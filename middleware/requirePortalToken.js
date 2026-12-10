const { timingSafeEqual } = require('node:crypto');
module.exports = function requirePortalToken(req, res, next) {
  res.set('Cache-Control', 'no-store');
  const token = process.env.LEAD_ADMIN_TOKEN;
  if (!token || token.length < 32) return res.status(503).json({success:false,message:'Private API not configured'});
  const expected = Buffer.from('Bearer ' + token);
  const received = Buffer.from(req.get('Authorization') || '');
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
    return res.status(401).json({success:false,message:'Unauthorized'});
  }
  next();
};
