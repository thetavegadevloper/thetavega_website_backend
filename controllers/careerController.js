// const CareerApplication =
//   require("../models/CareerApplication");

// /* =========================================================
//    CREATE APPLICATION
//    POST /api/careers
// ========================================================= */

// const createCareerApplication =
//   async (req, res) => {
//     try {
//       const {
//         full_name,
//         email,
//         mobile,
//         company_name,
//         career_area,
//         experience,
//         message,
//       } = req.body;

//       /* ================= REQUIRED ================= */

//       if (
//         !full_name ||
//         !email ||
//         !mobile ||
//         !career_area ||
//         !message
//       ) {
//         return res.status(400).json({
//           success: false,
//           message:
//             "Full name, email, mobile, career area and message are required.",
//         });
//       }

//       /* ================= EMAIL ================= */

//       const emailRegex =
//         /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//       if (
//         !emailRegex.test(
//           String(email).trim()
//         )
//       ) {
//         return res.status(400).json({
//           success: false,
//           message:
//             "Please provide a valid email address.",
//         });
//       }

//       /* ================= MOBILE ================= */

//       const normalizedMobile =
//         String(mobile).replace(/\D/g, "");

//       if (
//         normalizedMobile.length < 10 ||
//         normalizedMobile.length > 15
//       ) {
//         return res.status(400).json({
//           success: false,
//           message:
//             "Please provide a valid mobile number.",
//         });
//       }

//       /* ================= MESSAGE ================= */

//       if (
//         String(message).trim().length <
//         10
//       ) {
//         return res.status(400).json({
//           success: false,
//           message:
//             "Please provide more information about your profile.",
//         });
//       }

//       /* ================= SAVE ================= */

//       const application =
//         await CareerApplication.create({
//           full_name:
//             String(full_name).trim(),

//           email:
//             String(email)
//               .trim()
//               .toLowerCase(),

//           mobile:
//             String(mobile).trim(),

//           company_name:
//             company_name
//               ? String(
//                   company_name
//                 ).trim()
//               : "",

//           career_area:
//             String(career_area).trim(),

//           experience:
//             experience
//               ? String(experience).trim()
//               : "",

//           message:
//             String(message).trim(),

//           status: "NEW",

//           source: "WEBSITE",
//         });

//       return res.status(201).json({
//         success: true,

//         message:
//           "Career application submitted successfully.",

//         data: {
//           id: application._id,

//           status:
//             application.status,

//           submitted_at:
//             application.createdAt,
//         },
//       });
//     } catch (error) {
//       console.error(
//         "Career application error:",
//         error
//       );

//       return res.status(500).json({
//         success: false,
//         message:
//           "Unable to submit career application.",
//       });
//     }
//   };

// /* =========================================================
//    GET APPLICATIONS
// ========================================================= */

// const getCareerApplications =
//   async (req, res) => {
//     try {
//       const applications =
//         await CareerApplication.find({
//           is_active: true,
//         }).sort({
//           createdAt: -1,
//         });

//       return res.status(200).json({
//         success: true,

//         data: applications,
//       });
//     } catch (error) {
//       console.error(
//         "Fetch career applications error:",
//         error
//       );

//       return res.status(500).json({
//         success: false,
//         message:
//           "Unable to fetch career applications.",
//       });
//     }
//   };

// module.exports = {
//   createCareerApplication,
//   getCareerApplications,
// };




const CareerApplication =
  require("../models/CareerApplication");

const {
  sendDataEmail,
} = require("../services/mail.service");

/* =========================================================
   CREATE APPLICATION
   POST /api/careers
========================================================= */

const createCareerApplication = async (req, res) => {
  try {
    const {
      full_name,
      email,
      mobile,
      company_name,
      career_area,
      experience,
      message,
    } = req.body;

    /* ================= REQUIRED ================= */

    if (
      !full_name ||
      !email ||
      !mobile ||
      !career_area ||
      !message
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Full name, email, mobile, career area and message are required.",
      });
    }

    /* ================= EMAIL ================= */

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !emailRegex.test(
        String(email).trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide a valid email address.",
      });
    }

    /* ================= MOBILE ================= */

    const normalizedMobile =
      String(mobile).replace(/\D/g, "");

    if (
      normalizedMobile.length < 10 ||
      normalizedMobile.length > 15
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide a valid mobile number.",
      });
    }

    /* ================= MESSAGE ================= */

    if (
      String(message).trim().length < 10
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide more information about your profile.",
      });
    }

    /* ================= SAVE ================= */

    const application =
      await CareerApplication.create({
        full_name:
          String(full_name).trim(),

        email:
          String(email)
            .trim()
            .toLowerCase(),

        mobile:
          String(mobile).trim(),

        company_name:
          company_name
            ? String(company_name).trim()
            : "",

        career_area:
          String(career_area).trim(),

        experience:
          experience
            ? String(experience).trim()
            : "",

        message:
          String(message).trim(),

        status: "NEW",
        source: "WEBSITE",
      });

    /* ================= SEND EMAIL ================= */

    let emailSent = false;

    try {
      const savedData = application.toObject();

      await sendDataEmail({
        subject:
          `New Career Application - ${application.full_name}`,

        heading:
          "New Career Application Received",

        replyTo: application.email,

        data: savedData,
      });

      emailSent = true;

      console.log(
        "Career application email sent:",
        application._id
      );
    } catch (mailError) {
      console.error(
        "Career application email error:",
        mailError.message
      );
    }

    return res.status(201).json({
      success: true,
      message: emailSent
        ? "Career application submitted and email sent successfully."
        : "Career application submitted successfully, but notification email could not be sent.",

      email_sent: emailSent,

      data: {
        id: application._id,
        status: application.status,
        submitted_at:
          application.createdAt,
      },
    });
  } catch (error) {
    console.error(
      "Career application error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to submit career application.",
    });
  }
};

/* =========================================================
   GET APPLICATIONS
========================================================= */

const getCareerApplications = async (req, res) => {
  try {
    const applications =
      await CareerApplication.find({
        is_active: true,
      }).sort({
        createdAt: -1,
      });

    return res.status(200).json({
      success: true,
      data: applications,
    });
  } catch (error) {
    console.error(
      "Fetch career applications error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch career applications.",
    });
  }
};

module.exports = {
  createCareerApplication,
  getCareerApplications,
};