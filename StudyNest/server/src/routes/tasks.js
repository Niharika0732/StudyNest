import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Task from '../models/Task.js';
import protect from '../middleware/auth.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();
router.use(protect);
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  next();
};
const ownedTask = (id, user) => Task.findOne({ _id: id, user });

router.get('/', asyncHandler(async (req, res) => {
  const { status, priority, search } = req.query;
  const filter = { user: req.user._id };
  if (status === 'active') filter.completed = false;
  if (status === 'completed') filter.completed = true;
  if (['Low', 'Medium', 'High'].includes(priority)) filter.priority = priority;
  if (search) filter.title = { $regex: search.slice(0, 80), $options: 'i' };
  const tasks = await Task.find(filter).sort({ completed: 1, dueDate: 1, createdAt: -1 });
  res.json({ tasks });
}));

router.post('/', body('title').trim().isLength({ min: 1, max: 120 }).withMessage('Task title is required (max 120 characters).'), validate,
  asyncHandler(async (req, res) => {
    const task = await Task.create({ ...req.body, user: req.user._id });
    res.status(201).json({ task });
  })
);

router.get('/:id', asyncHandler(async (req, res) => {
  const task = await ownedTask(req.params.id, req.user._id);
  if (!task) return res.status(404).json({ message: 'Task not found.' });
  res.json({ task });
}));

router.put('/:id', body('title').optional().trim().isLength({ min: 1, max: 120 }).withMessage('Title must be 1–120 characters.'), validate,
  asyncHandler(async (req, res) => {
    const allowed = ['title', 'description', 'priority', 'dueDate', 'completed'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const task = await ownedTask(req.params.id, req.user._id);
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    Object.assign(task, updates);
    await task.save();
    res.json({ task });
  })
);

router.patch('/:id/toggle', asyncHandler(async (req, res) => {
  const task = await ownedTask(req.params.id, req.user._id);
  if (!task) return res.status(404).json({ message: 'Task not found.' });
  task.completed = !task.completed;
  await task.save();
  res.json({ task });
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  const task = await ownedTask(req.params.id, req.user._id);
  if (!task) return res.status(404).json({ message: 'Task not found.' });
  await task.deleteOne();
  res.json({ message: 'Task deleted.' });
}));
export default router;
