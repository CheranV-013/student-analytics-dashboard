import nodemailer from 'nodemailer';

let transporter = null;

export function initMailer(config) {
  if (!config?.host || !config?.user) {
    transporter = null;
    return;
  }

  transporter = nodemailer.createTransport({
    host: config.host,
    port: Number(config.port || 587),
    secure: Boolean(config.secure),
    auth: {
      user: config.user,
      pass: config.pass
    }
  });
}

export async function sendAlertEmail({ to, subject, text }) {
  if (!transporter || !to) return;
  try {
    await transporter.sendMail({
      from: 'Direct Link Monitoring <alerts@monitor.local>',
      to,
      subject,
      text
    });
  } catch (error) {
    console.warn('Email send failed:', error.message);
  }
}
