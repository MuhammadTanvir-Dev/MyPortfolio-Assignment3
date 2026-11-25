
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Verify JWT and load the current user
export const requireSignin = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Access denied. Please sign in.'
            });
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Retrieve current role from MongoDB
        const user = await User.findById(decoded.id)
            .select('_id name email role');

        if (!user) {
            return res.status(401).json({
                message: 'User account not found.'
            });
        }

        req.auth = user;

        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token.'
        });
    }
};


// Admin authorization middleware
export const requireAdmin = (req, res, next) => {

    if (!req.auth || req.auth.role !== 'admin') {
        return res.status(403).json({
            message: 'Access denied. Admin privileges required.'
        });
    }

    next();
};
