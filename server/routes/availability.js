import { Router } from 'express';
import { repository } from '../repository.js';
const router = Router();
router.get('/', async (req, res, next) => {
  try {
    const data = await repository.read('availability');
    const month = req.query.month;
    if (month) data.bookedDates = data.bookedDates.filter((d) => d.startsWith(month));
    res.json(data);
  } catch (e) {
    next(e);
  }
});
export default router;
