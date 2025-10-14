import express from 'express';
import { createBusiness, getStats, getQR, getBySlug } from '../controllers/businessController.js';
import authMiddleware from '../routes/authMiddleware.js';
const router = express.Router();

router.post('/', createBusiness);
router.get('/slug/:slug', getBySlug);
router.get('/:id/stats', authMiddleware, getStats);
router.get('/qr/:slug', getQR);

export default router;
