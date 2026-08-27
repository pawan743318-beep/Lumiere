const Contact = require("../models/Contact");

// CREATE CONTACT MESSAGE
const createContact = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      message,
    } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "Name, email and message are required",
      });
    }

    const contact = await Contact.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone || "",
      message: message.trim(),
    });

    res.status(201).json({
      message: "Message sent successfully",
      contact,
    });
  } catch (error) {
    console.error("Contact error:", error);

    res.status(500).json({
      message: "Failed to send message",
      error: error.message,
    });
  }
};

// GET ALL CONTACT MESSAGES - ADMIN
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({
      createdAt: -1,
    });

    res.json(contacts);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch messages",
      error: error.message,
    });
  }
};

module.exports = {
  createContact,
  getContacts,
};