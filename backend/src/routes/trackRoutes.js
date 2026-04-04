import { Router } from 'express';
import { trackVisit } from '../controllers/trackController.js';

const router = Router();

router.post('/', trackVisit);

export default router;
