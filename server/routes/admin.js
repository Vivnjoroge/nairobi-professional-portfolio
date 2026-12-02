import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { repository } from '../repository.js';
import { auth } from '../middleware/auth.js';
const router = Router();
router.post('/login', (req, res) => {
  const password = process.env.ADMIN_PASSWORD || 'admin';
  if (req.body.password !== password) return res.status(401).json({ error: 'Incorrect password' });
  const secret = process.env.JWT_SECRET || 'development-secret';
  res.json({ token: jwt.sign({ role: 'admin' }, secret, { expiresIn: '8h' }) });
});
router.get('/enquiries', auth, async (req, res, next) => {
  try {
    res.json(await repository.read('enquiries'));
  } catch (e) {
    next(e);
  }
});
router.patch('/enquiries/:id', auth, async (req, res, next) => {
  try {
    const allowed = ['new', 'contacted', 'deposit_confirmed', 'booked', 'declined'];
    if (!allowed.includes(req.body.status))
      return res.status(400).json({ error: 'Invalid status' });
    const list = await repository.read('enquiries');
    const item = list.find((e) => e.id === req.params.id);
    if (!item) return res.status(404).json({ error: 'Enquiry not found' });
    item.status = req.body.status;
    await repository.write('enquiries', list);
    res.json(item);
  } catch (e) {
    next(e);
  }
});
router.post('/projects', auth, async (req, res, next) => {
  try {
    const list = await repository.read('projects');
    const project = {
      id: `p${Date.now()}`,
      ...req.body,
      slug: req.body.slug || req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    };
    list.push(project);
    await repository.write('projects', list);
    res.status(201).json(project);
  } catch (e) {
    next(e);
  }
});
router.put('/projects/:id', auth, async (req, res, next) => {
  try {
    const list = await repository.read('projects');
    const i = list.findIndex((p) => p.id === req.params.id);
    if (i < 0) return res.status(404).json({ error: 'Project not found' });
    list[i] = { ...list[i], ...req.body };
    await repository.write('projects', list);
    res.json(list[i]);
  } catch (e) {
    next(e);
  }
});
router.delete('/projects/:id', auth, async (req, res, next) => {
  try {
    const list = await repository.read('projects');
    const found = list.find((p) => p.id === req.params.id);
    if (!found) return res.status(404).json({ error: 'Project not found' });
    await repository.write(
      'projects',
      list.filter((p) => p.id !== req.params.id),
    );
    res.json({ success: true });
  } catch (e) {
    next(e);
  }
});
router.put('/availability', auth, async (req, res, next) => {
  try {
    if (!Array.isArray(req.body.bookedDates))
      return res.status(400).json({ error: 'bookedDates must be an array' });
    await repository.write('availability', { bookedDates: [...new Set(req.body.bookedDates)] });
    res.json({ bookedDates: [...new Set(req.body.bookedDates)] });
  } catch (e) {
    next(e);
  }
});
export default router;
