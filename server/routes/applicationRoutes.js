import express from 'express';
import {
  applyForJob,
  getMyApplications,
  getJobApplications,
  getApplicationById,
  updateApplicationStatus,
  deleteApplication,
  getEmployerApplications,
} from '../controllers/applicationController.js';
import { protect, authorize } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Job Seeker routes
router.post('/', protect, authorize('jobseeker'), upload.single('resume'), applyForJob);
router.get('/my-applications', protect, authorize('jobseeker'), getMyApplications);
router.delete('/:id', protect, authorize('jobseeker'), deleteApplication);

// Employer routes
router.get('/job/:jobId', protect, authorize('employer', 'admin'), getJobApplications);
router.get('/employer/all', protect, authorize('employer'), getEmployerApplications);
router.put('/:id/status', protect, authorize('employer', 'admin'), updateApplicationStatus);

// Common routes
router.get('/:id', protect, getApplicationById);

export default router;
