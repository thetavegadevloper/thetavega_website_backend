const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || "smtp.gmail.com",
  port: Number(process.env.MAIL_PORT || 587),
  secure: false,

  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD,
  },
});

const escapeHtml = (value) => {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

const formatLabel = (key) => {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) =>
      character.toUpperCase()
    );
};

const formatValue = (value) => {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "Not Available";
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (value instanceof Date) {
    return value.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    });
  }

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
};

const sendDataEmail = async ({
  subject,
  heading,
  data,
  replyTo,
}) => {
  if (
    !process.env.MAIL_USER ||
    !process.env.MAIL_PASSWORD
  ) {
    throw new Error(
      "MAIL_USER or MAIL_PASSWORD is not configured"
    );
  }

  const recipient =
    process.env.MAIL_TO ||
    "ttpldevelopers@gmail.com";

  const plainText = Object.entries(data)
    .map(
      ([key, value]) =>
        `${formatLabel(key)}: ${formatValue(value)}`
    )
    .join("\n");

  const tableRows = Object.entries(data)
    .map(
      ([key, value]) => `
        <tr>
          <td style="
            width: 35%;
            padding: 10px;
            border: 1px solid #dddddd;
            background: #f6f8fa;
            font-weight: 600;
          ">
            ${escapeHtml(formatLabel(key))}
          </td>

          <td style="
            padding: 10px;
            border: 1px solid #dddddd;
            white-space: pre-wrap;
            word-break: break-word;
          ">
            ${escapeHtml(formatValue(value))}
          </td>
        </tr>
      `
    )
    .join("");

  return transporter.sendMail({
    from: `"Thetavega Website" <${process.env.MAIL_USER}>`,
    to: recipient,
    replyTo: replyTo || process.env.MAIL_USER,
    subject,

    text: `${heading}\n\n${plainText}`,

    html: `
      <div style="
        max-width: 750px;
        margin: 0 auto;
        font-family: Arial, sans-serif;
        color: #1f2937;
      ">
        <div style="
          padding: 20px;
          background: #0f2742;
          color: #ffffff;
        ">
          <h2 style="margin: 0;">
            ${escapeHtml(heading)}
          </h2>
        </div>

        <div style="padding: 20px;">
          <p>
            The following information was submitted through
            the Thetavega website:
          </p>

          <table style="
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          ">
            <tbody>
              ${tableRows}
            </tbody>
          </table>

          <p style="
            margin-top: 20px;
            color: #6b7280;
            font-size: 12px;
          ">
            This email was generated automatically by the
            Thetavega website.
          </p>
        </div>
      </div>
    `,
  });
};

module.exports = {
  sendDataEmail,
};