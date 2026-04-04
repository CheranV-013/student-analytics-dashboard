import { Router } from 'express';
import { createSite, listSites, updateSite, toggleSite, getTrackingScript } from '../controllers/siteController.js';

const router = Router();

router.get('/', listSites);
router.post('/', createSite);
router.patch('/:id', updateSite);
router.post('/:id/toggle', toggleSite);
router.get('/:id/script', getTrackingScript);

export default router;
