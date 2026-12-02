import { Router } from 'express';
import { repository } from '../repository.js';
const router = Router();
router.get('/', async (req, res, next) => {
  try {
    const projects = await repository.read('projects');
    res.json(
      req.query.category && req.query.category !== 'All'
        ? projects.filter((p) => p.category === req.query.category)
        : projects,
    );
  } catch (e) {
    next(e);
  }
});
router.get('/:slug', async (req, res, next) => {
  try {
    const projects = await repository.read('projects');
    const project = projects.find((p) => p.slug === req.params.slug);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (e) {
    next(e);
  }
});
export default router;
