const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS?.replace(/\s/g, '')
  }
});

const verifyTransporter = async () => {
  try {
    await transporter.verify();
    console.log('Email transporter verified successfully');
    return true;
  } catch (err) {
    console.error('Email transporter verification failed:', err.message);
    return false;
  }
};

const sendEmail = async (to, subject, text, html = null) => {
  try {
    const info = await transporter.sendMail({
      from: `"AI Solutions" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html
    });
    console.log('Email sent successfully:', info.messageId);
    return info;
  } catch (err) {
    console.error('Email send error:', err.message);
    console.error('Full error:', err);
    throw err;
  }
};

module.exports = sendEmail;
module.exports.verifyTransporter = verifyTransporter;