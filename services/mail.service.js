/* =========================================================
   ESCAPE HTML
========================================================= */

const escapeHtml = (value) => {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

/* =========================================================
   FORMAT LABEL
========================================================= */

const formatLabel = (key) => {
  return String(key)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) =>
      character.toUpperCase()
    );
};

/* =========================================================
   FORMAT VALUE
========================================================= */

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
      dateStyle: "medium",
      timeStyle: "medium",
    });
  }

  if (typeof value === "object") {
    try {
      return JSON.stringify(value, null, 2);
    } catch {
      return String(value);
    }
  }

  return String(value);
};

/* =========================================================
   SEND EMAIL THROUGH BREVO HTTPS API
========================================================= */

const sendDataEmail = async ({
  subject,
  heading,
  data,
  replyTo,
}) => {
  const brevoApiKey =
    process.env.BREVO_API_KEY;

  const senderEmail =
    process.env.MAIL_USER;

  const recipientEmail =
    process.env.MAIL_TO ||
    "ttpldevelopers@gmail.com";

  if (!brevoApiKey) {
    throw new Error(
      "BREVO_API_KEY is not configured"
    );
  }

  if (!senderEmail) {
    throw new Error(
      "MAIL_USER is not configured"
    );
  }

  if (!data || typeof data !== "object") {
    throw new Error(
      "Email data must be an object"
    );
  }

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
            vertical-align: top;
          ">
            ${escapeHtml(formatLabel(key))}
          </td>

          <td style="
            padding: 10px;
            border: 1px solid #dddddd;
            white-space: pre-wrap;
            word-break: break-word;
            vertical-align: top;
          ">
            ${escapeHtml(formatValue(value))}
          </td>
        </tr>
      `
    )
    .join("");

  const emailPayload = {
    sender: {
      name: "Thetavega Website",
      email: senderEmail,
    },

    to: [
      {
        email: recipientEmail,
        name: "Thetavega Developers",
      },
    ],

    subject,

    textContent:
      `${heading}\n\n${plainText}`,

    htmlContent: `
      <!DOCTYPE html>

      <html>
        <head>
          <meta charset="UTF-8" />
        </head>

        <body style="
          margin: 0;
          padding: 20px;
          background: #f1f5f9;
        ">
          <div style="
            max-width: 750px;
            margin: 0 auto;
            background: #ffffff;
            font-family: Arial, sans-serif;
            color: #1f2937;
            border-radius: 10px;
            overflow: hidden;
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
                The following information was submitted
                through the Thetavega website:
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
                This email was generated automatically by
                the Thetavega website.
              </p>
            </div>
          </div>
        </body>
      </html>
    `,
  };

  /*
    For Contact and Career forms, pressing Reply in the
    received email will reply directly to the visitor.
  */

  if (
    replyTo &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      String(replyTo).trim()
    )
  ) {
    emailPayload.replyTo = {
      email: String(replyTo)
        .trim()
        .toLowerCase(),
    };
  }

  const response = await fetch(
    "https://api.brevo.com/v3/smtp/email",
    {
      method: "POST",

      headers: {
        accept: "application/json",
        "api-key": brevoApiKey,
        "content-type": "application/json",
      },

      body: JSON.stringify(emailPayload),
    }
  );

  const responseText =
    await response.text();

  let responseData = {};

  if (responseText) {
    try {
      responseData =
        JSON.parse(responseText);
    } catch {
      responseData = {
        rawResponse: responseText,
      };
    }
  }

  if (!response.ok) {
    throw new Error(
      responseData.message ||
      `Brevo email failed with HTTP ${response.status}`
    );
  }

  console.log(
    "Email sent successfully through Brevo:",
    responseData.messageId || "No message ID"
  );

  return responseData;
};

module.exports = {
  sendDataEmail,
};