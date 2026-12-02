import nodemailer from 'nodemailer';

/**
 * Sends mail through an SMTP mailbox (Hostinger: smtp.hostinger.com, port 465).
 * Configured by SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and MAIL_FROM.
 */
export const mailConfigured = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

export async function sendResetEmail(to: string, link: string): Promise<void> {
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  const from = process.env.MAIL_FROM || `Astronomads <${process.env.SMTP_USER}>`;
  await transport.sendMail({
    from,
    to,
    subject: 'Reset your Astronomads password',
    text: `Someone asked to reset the password for your Astronomads account.\n\nOpen this link within an hour to choose a new one:\n${link}\n\nIf it wasn't you, ignore this email and your password stays the same.`,
    html: `<p>Someone asked to reset the password for your Astronomads account.</p><p><a href="${link}">Choose a new password</a> (the link works for one hour).</p><p>If it wasn't you, ignore this email and your password stays the same.</p>`,
  });
}

const send = async (o: { to: string; subject: string; text: string; html: string }) => {
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({ host: process.env.SMTP_HOST, port, secure: port === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
  await transport.sendMail({ from: process.env.MAIL_FROM || `Astronomads <${process.env.SMTP_USER}>`, ...o });
};

/** Sent once when the payment is confirmed: the written reading follows within 48 hours. */
export async function sendOrderReceived(to: string, name: string, link: string, due: string): Promise<void> {
  await send({
    to,
    subject: `We are writing your ${name}`,
    text: `Thank you for your order. Your ${name} is being written for you now, from your own chart, and arrives by email by ${due}.\n\nYour chart and its data are already open at this link:\n${link}\n\nKeep the link: your written reading appears there too.`,
    html: `<p>Thank you for your order. Your ${name} is being written for you now, from your own chart, and arrives by email by ${due}.</p><p><a href="${link}">Open your chart</a> (its data is ready now; your written reading appears on the same page).</p>`,
  });
}

/** Sent when the written reading is finished. */
export async function sendReportReady(to: string, name: string, link: string): Promise<void> {
  await send({
    to,
    subject: `Your ${name} is ready`,
    text: `Your ${name} is written and ready to read:\n${link}\n\nKeep this link: it opens your report any time, and you can save it as a PDF from the page.`,
    html: `<p>Your ${name} is written and ready to read.</p><p><a href="${link}">Open your report</a></p><p>Keep this link: it opens your report any time, and you can save it as a PDF from the page.</p>`,
  });
}

/** Any plain message from the site, such as a booking notice or a support request. */
export async function sendMail(o: { to: string; subject: string; text: string; replyTo?: string }): Promise<void> {
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({ host: process.env.SMTP_HOST, port, secure: port === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
  const from = process.env.MAIL_FROM || `Astronomads <${process.env.SMTP_USER}>`;
  await transport.sendMail({ from, to: o.to, subject: o.subject, text: o.text, replyTo: o.replyTo });
}

/** Where support requests and new reader applications go: SUPPORT_EMAIL, or the sending mailbox. */
export const supportInbox = () => process.env.SUPPORT_EMAIL || process.env.SMTP_USER || '';

/** Sends without failing the request: a mail hiccup is logged, and the page still answers. */
export async function trySend(o: Parameters<typeof sendMail>[0]): Promise<boolean> {
  if (!mailConfigured() || !o.to) return false;
  try {
    await sendMail(o);
    return true;
  } catch (e) {
    console.error('[mail]', e);
    return false;
  }
}
