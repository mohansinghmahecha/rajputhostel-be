// const mailgun = require("mailgun-js");
const nodemailer = require("nodemailer");

// const mg = mailgun({
//   apiKey: process.env.MAILGUN_API_KEY,
//   domain: process.env.MAILGUN_DOMAIN
// });

// module.exports = async ({ to, subject, text }) => {
//   await mg.messages().send({
//     from: "Hostel App <noreply@yourdomain.com>",
//     to,
//     subject,
//     text
//   });
// };


const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false, // TLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

module.exports = async ({ to, subject, text }) => {
  await transporter.sendMail({
    from: `"Hostel App" <${process.env.SMTP_USER}>`,
    to,
    subject,
    text
  });
};

