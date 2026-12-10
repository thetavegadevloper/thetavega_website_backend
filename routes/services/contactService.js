const pool = require("../config/db");

const saveContact = async (data) => {
  const query = `
    INSERT INTO contact_messages
    (full_name,email,mobile,company_name,subject,message)
    VALUES ($1,$2,$3,$4,$5,$6)
    RETURNING *
  `;

  const values = [
    data.fullName,
    data.email,
    data.mobile,
    data.companyName,
    data.subject,
    data.message,
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
};

module.exports = {
  saveContact,
};