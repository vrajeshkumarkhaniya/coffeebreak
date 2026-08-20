import express from 'express';
import {
  submitContact,
  getContactMessages,
  updateContactStatus
} from '../controllers/contactController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

router.route('/')
  .post(submitContact)
  .get(protect, admin, getContactMessages);

router.put('/:id/status', protect, admin, updateContactStatus);

export default router;
