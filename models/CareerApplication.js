const mongoose = require("mongoose");

const careerApplicationSchema =
  new mongoose.Schema(
    {
      full_name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100,
      },

      email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        maxlength: 150,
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
        maxlength: 150,
        default: "",
      },

      career_area: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100,
      },

      experience: {
        type: String,
        trim: true,
        maxlength: 50,
        default: "",
      },

      message: {
        type: String,
        required: true,
        trim: true,
        maxlength: 3000,
      },

      status: {
        type: String,

        enum: [
          "NEW",
          "UNDER_REVIEW",
          "SHORTLISTED",
          "REJECTED",
          "HIRED",
        ],

        default: "NEW",
      },

      source: {
        type: String,
        default: "WEBSITE",
      },

      is_active: {
        type: Boolean,
        default: true,
      },
    },
    {
      timestamps: true,
    }
  );

/* ================= INDEXES ================= */

careerApplicationSchema.index({
  createdAt: -1,
});

careerApplicationSchema.index({
  email: 1,
});

careerApplicationSchema.index({
  status: 1,
});

careerApplicationSchema.index({
  career_area: 1,
});

module.exports = mongoose.model(
  "CareerApplication",
  careerApplicationSchema
);