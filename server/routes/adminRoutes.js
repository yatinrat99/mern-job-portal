import express from 'express';
import {
  getAllUsers,
  toggleBlockUser,
  deleteUser,
  getAllJobs,
  approveJob,
  deleteJobAdmin,
  getAnalytics,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes require admin role
router.use(protect, authorize('admin'));

// User management
router.get('/users', getAllUsers);
router.put('/users/:id/block', toggleBlockUser);
router.delete('/users/:id', deleteUser);

// Job management
router.get('/jobs', getAllJobs);
router.put('/jobs/:id/approve', approveJob);
router.delete('/jobs/:id', deleteJobAdmin);

// Analytics
router.get('/analytics', getAnalytics);

export default router;
