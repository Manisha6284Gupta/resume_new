import express from 'express';
import {
  createOrUpdateVisitingCard,
  getMyVisitingCard
} from '../controllers/visitingCardController.js';
import { authenticateUser } from '../middleware/authVisitingCardMiddleware.js';

const router = express.Router();

router.post('/', authenticateUser, createOrUpdateVisitingCard);
router.get('/', authenticateUser, getMyVisitingCard);

export default router;
