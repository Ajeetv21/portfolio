const Contact = require("../models/contact");
const sendMail = require("../utils/sendMail");

exports.createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, msg: "All fields required" });
    }

    // Save contact in DB
    const data = await Contact.create({ name, email, message });

    // Attempt to send email
    try {
      await sendMail(
        process.env.ADMIN_EMAIL,
        "New Portfolio Contact",
        `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
      );
    } catch (emailError) {
      console.error("Email sending failed:", emailError.message);
      return res.status(201).json({ 
        success: true, 
        msg: "Message saved but email failed", 
        data 
      });
    }

    res.status(201).json({ success: true, msg: "Message sent successfully", data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
