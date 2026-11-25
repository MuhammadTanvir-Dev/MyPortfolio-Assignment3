
import express from 'express';

import {
    getUsers,
    getUserById,
    updateUser,
    deleteUser
} from '../controllers/userController.js';

import {
    requireSignin,
    requireAdmin
} from '../middleware/auth.js';

const router = express.Router();

// Only Admin can manage registered accounts
router.get('/', requireSignin, requireAdmin, getUsers);
router.get('/:id', requireSignin, requireAdmin, getUserById);
router.put('/:id', requireSignin, requireAdmin, updateUser);
router.delete('/:id', requireSignin, requireAdmin, deleteUser);

export default router;
