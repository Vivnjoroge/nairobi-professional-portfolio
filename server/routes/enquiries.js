import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { repository } from '../repository.js';
import { validate } from '../middleware/validate.js';
const clean = z
  .string()
  .trim()
  .transform((s) => s.replace(/<[^>]*>/g, ''));
const schema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().optional().default(''),
  serviceId: z.string().optional().default('custom'),
  preferredDate: z.string().optional().default(''),
  budget: z.string().optional().default(''),
  message: clean.pipe(z.string().min(10)),
  mpesaRef: z.string().optional().default(''),
});
const router = Router();
router.post(
  '/',
  rateLimit({
    windowMs: 3600000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many enquiries. Please try again later.' },
  }),
  validate(schema),
  async (req, res, next) => {
    try {
      const availability = await repository.read('availability');
      if (
        req.validated.preferredDate &&
        availability.bookedDates.includes(req.validated.preferredDate)
      )
        return res.status(400).json({ error: 'That date is already booked' });
      const enquiries = await repository.read('enquiries');
      const id = `NS-${Date.now().toString(36).toUpperCase()}`;
      const enquiry = { id, ...req.validated, status: 'new', createdAt: new Date().toISOString() };
      enquiries.unshift(enquiry);
      await repository.write('enquiries', enquiries);
      res.status(201).json({ id, message: 'Thank you, I’ll reply within 24 hours' });
    } catch (e) {
      next(e);
    }
  },
);
export default router;
