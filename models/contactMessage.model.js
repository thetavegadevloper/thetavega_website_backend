const mongoose = require("mongoose");

const contactMessageSchema = new mongoose.Schema(
  {
    full_name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 200,
    },

    mobile: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },

    company_name: {
      type: String,
      trim: true,
      maxlength: 200,
      default: null,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 250,
    },

    lead_status: {
      type: String,
      enum: ["new", "qualified", "quotation", "order", "closed_lost"],
      default: "new",
    },
    lead_status_updated_at: { type: Date, default: null },

    message: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: false,
    },

    collection: "contact_messages",
  }
);

module.exports = mongoose.model(
  "ContactMessage",
  contactMessageSchema
);