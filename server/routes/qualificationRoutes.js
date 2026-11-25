
import express from 'express';

import {
    getQualifications,
    getQualificationById,
    createQualification,
    updateQualification,
    deleteQualification,
    deleteAllQualifications
} from '../controllers/qualificationController.js';

import {
    requireSignin,
    requireAdmin
} from '../middleware/auth.js';

const router = express.Router();

// Anyone can read (portfolio is public)
router.get('/', getQualifications);
router.get('/:id', getQualificationById);

// Only Admin can perform CRUD modifications
router.post('/', requireSignin, requireAdmin, createQualification);
router.put('/:id', requireSignin, requireAdmin, updateQualification);
router.delete('/:id', requireSignin, requireAdmin, deleteQualification);
router.delete('/', requireSignin, requireAdmin, deleteAllQualifications);

export default router;
