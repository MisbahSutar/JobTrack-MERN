import { Router } from 'express';
import mongoose from 'mongoose';
import Application from '../models/Application.js';
import { validateApplication } from '../utils/validation.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.search) {
      const search = String(req.query.search).slice(0, 100);
      filter.$or = [
        { company: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }
    const applications = await Application.find(filter).sort({ createdAt: -1 });
    res.json({ applications });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application ID.' });
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json({ application });
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const result = validateApplication(req.body);
    if (!result.valid) return res.status(400).json({ message: result.errors.join(' ') });
    const application = await Application.create(req.body);
    res.status(201).json({ message: 'Application created.', application });
  } catch (error) { next(error); }
});

router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application ID.' });
    const result = validateApplication(req.body);
    if (!result.valid) return res.status(400).json({ message: result.errors.join(' ') });
    const application = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json({ message: 'Application updated.', application });
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application ID.' });
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json({ message: 'Application deleted.' });
  } catch (error) { next(error); }
});

export default router;
