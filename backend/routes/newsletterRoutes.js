import express from 'express';
import {
  subscribeNewsletter,
  getSubscribers
} from '../controllers/newsletterController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

router.route('/')
  .post(subscribeNewsletter)
  .get(protect, admin, getSubscribers);

export default router;
