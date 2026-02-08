const nodemailer = require("nodemailer");

const sendMail = async (to, subject, text) => {

  const ports = [
    { port: 587, secure: false },
    { port: 465, secure: true },  
  ];

  for (let p of ports) {
    try {
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: p.port,
        secure: p.secure,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      // Verify connection
      await transporter.verify();
      console.log(`SMTP Server ready on port ${p.port}`);

      // Send email
      const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to,
        subject,
        text,
      });

      console.log("Email sent:", info.messageId);
      return;
    } catch (error) {
      console.error(`Failed on port ${p.port}:`, error.message);
    }
  }

  throw new Error("Email could not be sent on any port");
};

module.exports = sendMail;
