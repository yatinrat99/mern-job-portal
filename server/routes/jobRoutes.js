import express from 'express';
import {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs,
} from '../controllers/jobController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getJobs);

// Protected routes (Employer only)
// IMPORTANT: keep specific routes ABOVE '/:id' to avoid route conflicts.
router.get('/employer/my-jobs', protect, authorize('employer'), getMyJobs);
router.post('/', protect, authorize('employer'), createJob);

// Param routes
router.get('/:id', getJobById);
router.put('/:id', protect, authorize('employer', 'admin'), updateJob);
router.delete('/:id', protect, authorize('employer', 'admin'), deleteJob);

export default router;
