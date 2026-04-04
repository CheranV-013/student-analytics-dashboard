import { Router } from 'express';
import {
  listVisits,
  exportVisits,
  overview,
  timeseries,
  devices,
  browsers,
  countries,
  listSitesLite
} from '../controllers/visitController.js';

const router = Router();

router.get('/', listVisits);
router.get('/export', exportVisits);
router.get('/overview', overview);
router.get('/timeseries', timeseries);
router.get('/devices', devices);
router.get('/browsers', browsers);
router.get('/countries', countries);
router.get('/sites-lite', listSitesLite);

export default router;
