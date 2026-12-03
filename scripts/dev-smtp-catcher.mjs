// Local SMTP "catcher" for testing lead emails without a real mail provider.
//   node scripts/dev-smtp-catcher.mjs           (listens on 127.0.0.1:2525)
// Then set: SMTP_HOST=127.0.0.1 SMTP_PORT=2525 SMTP_SECURE=false EMAIL_FROM="Nano Shield <no-reply@nanoshieldfabricglow.com>"
// Received messages are written to .data/mail/*.eml (git-ignored). NEVER use in production.
import { SMTPServer } from 'smtp-server';
import { simpleParser } from 'mailparser';
import { mkdir, writeFile } from 'node:fs/promises';

const port = Number(process.env.CATCHER_PORT || 2525);
await mkdir('.data/mail', { recursive: true });

const server = new SMTPServer({
  authOptional: true,
  disabledCommands: ['STARTTLS'],
  logger: false,
  size: 30 * 1024 * 1024,
  onData(stream, session, callback) {
    const chunks = [];
    stream.on('data', (c) => chunks.push(c));
    stream.on('end', async () => {
      const raw = Buffer.concat(chunks);
      const mail = await simpleParser(raw);
      const file = `.data/mail/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.eml`;
      await writeFile(file, raw);
      console.log(
        JSON.stringify({
          file,
          to: mail.to?.text,
          from: mail.from?.text,
          replyTo: mail.replyTo?.text,
          subject: mail.subject,
          attachments: mail.attachments.map((a) => `${a.filename} (${a.contentType}, ${a.size} B)`),
          reference: mail.headers.get('x-enquiry-reference'),
        }),
      );
      callback();
    });
  },
});

server.listen(port, '127.0.0.1', () => console.log(`SMTP catcher listening on 127.0.0.1:${port}`));
