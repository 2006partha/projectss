const jwt = require('jsonwebtoken');

const authmiddleware = (req, res, next) => {
  const authheader = req.headers.authorization;
  const token = authheader && authheader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      message: "Authorization token missing"
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded; // attach user payload to request
    next();
  } catch (error) {
    return res.status(403).json({
      message: "Invalid or expired token"
    });
  }
};

module.exports = authmiddleware;

