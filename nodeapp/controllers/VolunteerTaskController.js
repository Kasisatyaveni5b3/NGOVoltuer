const VolunteerTask = require('../models/VolunteerTask');

exports.createTask = async (req, res) => {
  try {
    const task = new VolunteerTask(req.body);
    const savedTask = await task.save();
    res.json(savedTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await VolunteerTask.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.applyToTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { username } = req.body;
    const task = await VolunteerTask.findById(taskId);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    task.assignedTo = username;
    task.status = 'Applied';
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getContributionsByVolunteer = async (req, res) => {
  try {
    const { username } = req.query;
    const tasks = await VolunteerTask.find({ assignedTo: username });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};