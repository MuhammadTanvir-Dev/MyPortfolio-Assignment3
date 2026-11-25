
import express from 'express';

import {
    getContacts,
    getContactById,
    createContact,
    updateContact,
    deleteContact,
    deleteAllContacts
} from '../controllers/contactController.js';

import {
    requireSignin,
    requireAdmin
} from '../middleware/auth.js';

const router = express.Router();

// Public contact form submission
router.post('/', createContact);

// Admin and User: Read contacts
router.get('/', requireSignin, getContacts);
router.get('/:id', requireSignin, getContactById);

// Admin only: Manage contacts
router.put('/:id', requireSignin, requireAdmin, updateContact);
router.delete('/:id', requireSignin, requireAdmin, deleteContact);
router.delete('/', requireSignin, requireAdmin, deleteAllContacts);

export default router;
