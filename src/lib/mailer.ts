import tls from 'node:tls';
import net from 'node:net';

export interface EmailAttachment {
  filename: string;
  contentType: string;
  content: Buffer;
}

export interface SendEnquiryEmailOptions {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  attachments: EmailAttachment[];
}

function stripCrlf(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function foldBase64(b64: string): string {
  return b64.replace(/.{1,76}/g, '$&\r\n').trimEnd();
}

function buildMimeMessage(opts: SendEnquiryEmailOptions & { from: string }): string {
  const boundary = `----VaradEnquiry_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  const altBoundary = `----VaradAlt_${Date.now()}_${Math.random().toString(16).slice(2)}`;

  const headers = [
    `From: ${stripCrlf(opts.from)}`,
    `To: ${stripCrlf(opts.to)}`,
    `Reply-To: ${stripCrlf(opts.replyTo)}`,
    `Subject: ${stripCrlf(opts.subject)}`,
    `Date: ${new Date().toUTCString()}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
    '',
    `--${altBoundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    foldBase64(Buffer.from(opts.text, 'utf8').toString('base64')),
    '',
    `--${altBoundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    foldBase64(Buffer.from(opts.html, 'utf8').toString('base64')),
    '',
    `--${altBoundary}--`
  ];

  for (const att of opts.attachments) {
    const safeName = stripCrlf(att.filename).replace(/"/g, '_');
    headers.push(
      `--${boundary}`,
      `Content-Type: ${stripCrlf(att.contentType)}; name="${safeName}"`,
      'Content-Transfer-Encoding: base64',
      `Content-Disposition: attachment; filename="${safeName}"`,
      '',
      foldBase64(att.content.toString('base64'))
    );
  }

  headers.push(`--${boundary}--`, '');
  return headers.join('\r\n');
}

async function sendViaSmtp(opts: SendEnquiryEmailOptions): Promise<void> {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || '465');
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE !== 'false' : port === 465;
  const user = process.env.SMTP_USER || '';
  const pass = process.env.SMTP_PASS || '';
  const from = process.env.ENQUIRY_FROM_EMAIL || user;

  if (!user || !pass) {
    throw new Error('SMTP credentials missing');
  }

  const rawMime = buildMimeMessage({ ...opts, from });
  // Dot-stuff lines beginning with '.' per RFC 5321
  const stuffedMime = rawMime.replace(/^\./gm, '..');

  await new Promise<void>((resolve, reject) => {
    let buffer = '';
    let settled = false;
    let currentReject = reject;

    const socket: net.Socket | tls.TLSSocket = secure
      ? tls.connect({ host, port, servername: host })
      : net.connect({ host, port });

    socket.setTimeout(15000, () => {
      cleanup(new Error('SMTP connection timed out'));
    });

    const cleanup = (err?: Error) => {
      if (settled) return;
      settled = true;
      if (err) {
        socket.destroy();
        currentReject(err);
      } else {
        socket.end();
        resolve();
      }
    };

    const waitResponse = (expectedPrefix: string): Promise<string> =>
      new Promise((res, rej) => {
        currentReject = rej;
        const onData = (chunk: Buffer) => {
          buffer += chunk.toString('utf8');
          const lines = buffer.split('\r\n');
          // Multi-line SMTP responses have '-' at pos 3 until final line has ' ' at pos 3
          for (let i = 0; i < lines.length - 1; i++) {
            const line = lines[i];
            if (/^\d{3} /.test(line)) {
              const full = lines.slice(0, i + 1).join('\r\n');
              buffer = lines.slice(i + 1).join('\r\n');
              socket.off('data', onData);
              if (!line.startsWith(expectedPrefix)) {
                rej(new Error(`SMTP unexpected response: ${line}`));
              } else {
                res(full);
              }
              return;
            }
          }
        };
        socket.on('data', onData);
      });

    socket.on('error', (err) => cleanup(err));

    (async () => {
      try {
        await waitResponse('220');
        socket.write('EHLO varadengineering.local\r\n');
        await waitResponse('250');

        socket.write('AUTH LOGIN\r\n');
        await waitResponse('334');
        socket.write(`${Buffer.from(user, 'utf8').toString('base64')}\r\n`);
        await waitResponse('334');
        socket.write(`${Buffer.from(pass, 'utf8').toString('base64')}\r\n`);
        await waitResponse('235');

        socket.write(`MAIL FROM:<${stripCrlf(from)}>\r\n`);
        await waitResponse('250');
        socket.write(`RCPT TO:<${stripCrlf(opts.to)}>\r\n`);
        await waitResponse('250');

        socket.write('DATA\r\n');
        await waitResponse('354');
        socket.write(`${stuffedMime}\r\n.\r\n`);
        await waitResponse('250');

        socket.write('QUIT\r\n');
        cleanup();
      } catch (err) {
        cleanup(err instanceof Error ? err : new Error('SMTP delivery failed'));
      }
    })();
  });
}

async function sendViaResend(opts: SendEnquiryEmailOptions): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY || '';
  const from = process.env.ENQUIRY_FROM_EMAIL || 'Varad Engineering <onboarding@resend.dev>';

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from,
      to: [opts.to],
      reply_to: opts.replyTo,
      subject: opts.subject,
      text: opts.text,
      html: opts.html,
      attachments: opts.attachments.map((att) => ({
        filename: att.filename,
        content: att.content.toString('base64')
      }))
    })
  });

  if (!res.ok) {
    throw new Error(`HTTP mail API returned status ${res.status}`);
  }
}

export function isMailConfigured(): boolean {
  if (process.env.RESEND_API_KEY) return true;
  if (process.env.SMTP_USER && process.env.SMTP_PASS) return true;
  return false;
}

export async function sendEnquiryEmail(opts: SendEnquiryEmailOptions): Promise<void> {
  if (process.env.RESEND_API_KEY) {
    await sendViaResend(opts);
    return;
  }
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    await sendViaSmtp(opts);
    return;
  }
  throw new Error('Mail service not configured');
}
