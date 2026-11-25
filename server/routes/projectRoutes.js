
import express from 'express';

import {
    getProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject,
    deleteAllProjects
} from '../controllers/projectController.js';

import {
    requireSignin,
    requireAdmin
} from '../middleware/auth.js';

const router = express.Router();

// Anyone can read (portfolio is public)
router.get('/', getProjects);
router.get('/:id', getProjectById);

// Only Admin can perform CRUD modifications
router.post('/', requireSignin, requireAdmin, createProject);
router.put('/:id', requireSignin, requireAdmin, updateProject);
router.delete('/:id', requireSignin, requireAdmin, deleteProject);
router.delete('/', requireSignin, requireAdmin, deleteAllProjects);

export default router;
