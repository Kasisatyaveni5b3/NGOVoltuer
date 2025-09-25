const express = require('express');
const router = express.Router();
const controller = require('../controllers/VolunteerTaskController');

router.post('/tasks', controller.createTask);
router.get('/tasks', controller.getAllTasks);
router.post('/apply/:taskId', controller.applyToTask);
router.get('/contributions', controller.getContributionsByVolunteer);

module.exports = router;