import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Note from '../models/Note.js';
import protect from '../middleware/auth.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();
router.use(protect);
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  next();
};
const ownedNote = (id, user) => Note.findOne({ _id: id, user });

router.get('/', asyncHandler(async (req, res) => {
  const filter = { user: req.user._id };
  if (req.query.search) filter.$or = [
    { title: { $regex: req.query.search.slice(0, 80), $options: 'i' } },
    { content: { $regex: req.query.search.slice(0, 80), $options: 'i' } }
  ];
  res.json({ notes: await Note.find(filter).sort({ updatedAt: -1 }) });
}));
router.post('/', body('title').trim().isLength({ min: 1, max: 120 }).withMessage('Note title is required.'),
  body('content').optional().isLength({ max: 10000 }).withMessage('Note is too long.'), validate,
  asyncHandler(async (req, res) => {
    const note = await Note.create({ ...req.body, user: req.user._id });
    res.status(201).json({ note });
  })
);
router.put('/:id', body('title').optional().trim().isLength({ min: 1, max: 120 }).withMessage('Title must be 1–120 characters.'), validate,
  asyncHandler(async (req, res) => {
    const note = await ownedNote(req.params.id, req.user._id);
    if (!note) return res.status(404).json({ message: 'Note not found.' });
    for (const key of ['title', 'content', 'color']) if (req.body[key] !== undefined) note[key] = req.body[key];
    await note.save();
    res.json({ note });
  })
);
router.delete('/:id', asyncHandler(async (req, res) => {
  const note = await ownedNote(req.params.id, req.user._id);
  if (!note) return res.status(404).json({ message: 'Note not found.' });
  await note.deleteOne();
  res.json({ message: 'Note deleted.' });
}));
export default router;
