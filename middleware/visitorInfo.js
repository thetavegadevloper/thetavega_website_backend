const useragent = require("useragent");
const geoip = require("geoip-lite");

const visitorInfo = (req, res, next) => {
  const ip =
    req.headers["x-forwarded-for"] ||
    req.socket.remoteAddress ||
    req.ip;

  const geo = geoip.lookup(ip) || {};

  const agent = useragent.parse(req.headers["user-agent"]);

  req.visitor = {
    ip,
    country: geo.country || "Unknown",
    city: geo.city || "Unknown",
    browser: agent.family,
    os: agent.os.family,
    device: agent.device.family
  };

  next();
};

module.exports = visitorInfo;