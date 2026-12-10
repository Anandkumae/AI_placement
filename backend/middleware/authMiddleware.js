const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes — requires valid JWT and existing user
const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'skillbridge_secret_key_123');
            req.user = await User.findById(decoded.id);
            if (!req.user) {
                return res.status(401).json({ success: false, message: 'Not authorized, user not found' });
            }
            return next();
        } catch (error) {
            console.error(error);
            return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized, no token' });
    }
};

// Role-based authorization middleware
const authorize = (...roles) => (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ success: false, message: 'Not authorized' });
    }
    if (!roles.includes(req.user.role)) {
        return res.status(403).json({
            success: false,
            message: `Access denied for role "${req.user.role}". Required: ${roles.join(', ')}`,
        });
    }
    return next();
};

// Optional auth — attaches user if token present, continues as guest if not
const optionalAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer')) {
            const token = authHeader.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'skillbridge_secret_key_123');
            req.user = await User.findById(decoded.id);
        } else {
            req.user = null;
        }
    } catch (error) {
        req.user = null;
    }
    next();
};

module.exports = { protect, authorize, optionalAuth };
