const express = require('express');
const { generatePlan, getPlans, getPlan, updateTaskStatus } = require('../controllers/planController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // All plan routes are protected

router.route('/')
  .post(generatePlan)
  .get(getPlans);

router.route('/:id')
  .get(getPlan);

router.route('/:id/tasks/:taskId')
  .put(updateTaskStatus);

module.exports = router;
