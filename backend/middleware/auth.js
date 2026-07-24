const { verifyAccessToken } = require('../utils/tokenHelper');
const { errorResponse } = require('../utils/apiResponse');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(res, 'Access denied. No token provided.', [], 401);
    }

    const token = authHeader.replace('Bearer ', '');
    const decoded = verifyAccessToken(token);

    const user = await User.findById(decoded.id);
    if (!user) {
      return errorResponse(res, 'User no longer exists.', [], 401);
    }

    if (user.status === 'Suspended') {
      return errorResponse(res, 'Account has been suspended.', [], 403);
    }

    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    return errorResponse(res, 'Invalid or expired token.', [error.message], 401);
  }
};

module.exports = auth;
