import express from 'express';
import { savePrediction, getUserPredictions,clearPredictions } from '../controllers/prediction.controller.js';
import { verifyToken } from '../middleware/verifyToken.js';

const router = express.Router();

router.post('/save', verifyToken, savePrediction);
router.get('/history', verifyToken, getUserPredictions);
router.delete('/clear', verifyToken, clearPredictions);

export default router;