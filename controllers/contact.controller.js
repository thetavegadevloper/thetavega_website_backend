const ContactMessage = require("../models/contactMessage.model");

const createContactMessage = async (req, res) => {
  try {
    const {
      full_name,
      email,
      mobile,
      company_name,
      subject,
      message,
    } = req.body;

    if (!full_name || !email || !mobile || !subject || !message) {
      return res.status(400).json({
        success: false,
        message:
          "Full name, email, mobile, subject and message are required",
      });
    }

    const contact = await ContactMessage.create({
      full_name,
      email,
      mobile,
      company_name: company_name || null,
      subject,
      message,
    });
    console.log(
  "✅ SAVED CONTACT IN MONGODB:",
  contact
);

    return res.status(201).json({
      success: true,
      message: "Contact message submitted successfully",
      data: contact,
    });
  } catch (error) {
    console.error("Create contact message error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit contact message",
      error: error.message,
    });
  }
};

const getContactMessages = async (req, res) => {
  try {
    const contacts = await ContactMessage.find()
      .sort({ created_at: -1 });

    return res.status(200).json({
      success: true,
      message: "Contact messages fetched successfully",
      data: contacts,
    });
  } catch (error) {
    console.error("Get contact messages error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch contact messages",
      error: error.message,
    });
  }
};

module.exports = {
  createContactMessage,
  getContactMessages,
};