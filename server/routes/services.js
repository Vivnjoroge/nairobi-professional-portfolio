import { Router } from 'express';
import { repository } from '../repository.js';
const router = Router();
router.get('/', async (req, res, next) => {
  try {
    res.json(await repository.read('services'));
  } catch (e) {
    next(e);
  }
});
export default router;
