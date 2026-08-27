const validateContact = (body) => {
  const {
    fullName,
    email,
    mobile,
    companyName,
    subject,
    message,
  } = body;

  if (!fullName || fullName.trim().length < 3)
    return "Name must be at least 3 characters";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email))
    return "Invalid email";

  const mobileRegex = /^[0-9]{10}$/;

  if (!mobileRegex.test(mobile))
    return "Mobile must be 10 digits";

  if (!subject || subject.length < 3)
    return "Subject required";

  if (!message || message.length < 10)
    return "Message too short";

  return null;
};

module.exports = validateContact;