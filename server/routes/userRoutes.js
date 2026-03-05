import express from 'express';
import {
  getUserProfile,
  updateUserProfile,
  uploadResume,
  getUserById,
} from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);
router.post('/upload-resume', protect, authorize('jobseeker'), upload.single('resume'), uploadResume);
router.get('/:id', protect, getUserById);

export default router;
