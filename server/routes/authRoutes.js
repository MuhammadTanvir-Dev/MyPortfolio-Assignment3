
import express from 'express';

import {
    signup,
    signin,
    signout
} from '../controllers/authController.js';

import {
    requireSignin,
    requireAdmin
} from '../middleware/auth.js';

const router = express.Router();

// Public authentication routes
router.post('/signup', signup);
router.post('/signin', signin);

// Signout
router.get('/signout', signout);

// Protected test route
router.get('/protected', requireSignin, (req, res) => {
    res.status(200).json({
        message: 'Welcome! You have accessed a protected route.',
        user: req.auth
    });
});

// Admin-only test route
router.get('/admin', requireSignin, requireAdmin, (req, res) => {
    res.status(200).json({
        message: 'Welcome Admin! You have administrator access.',
        user: req.auth
    });
});

export default router;
