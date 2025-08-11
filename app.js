import express from 'express';
const router = express.Router();
import authRoutes from './routes/authRoutes.js'
import postRoutes from './routes/postRoutes.js'


router.use('/auth', authRoutes);
router.use('/post',postRoutes)

export default router;