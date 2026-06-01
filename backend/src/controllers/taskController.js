const Task = require('../models/Task');

exports.list = async (req, res, next) => {
  try {
    const tasks = await Task.findAll({ where: { userId: req.user.id }, order: [['id', 'DESC']] });
    res.json(tasks);
  } catch (e) { next(e); }
};

exports.get = async (req, res, next) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) return res.status(404).json({ error: 'Not found' });
    res.json(task);
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, userId: req.user.id });
    res.status(201).json(task);
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) return res.status(404).json({ error: 'Not found' });
    await task.update(req.body);
    res.json(task);
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const n = await Task.destroy({ where: { id: req.params.id, userId: req.user.id } });
    if (!n) return res.status(404).json({ error: 'Not found' });
    res.status(204).end();
  } catch (e) { next(e); }
};
