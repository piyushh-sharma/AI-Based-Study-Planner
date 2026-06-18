const Plan = require('../models/Plan');

// @desc    Generate a new study plan
// @route   POST /api/v1/plans
// @access  Private
const generatePlan = async (req, res) => {
  try {
    const { title, subjects, examDate, dailyHours } = req.body;

    if (!title || !subjects || !subjects.length || !examDate || !dailyHours) {
      return res.status(400).json({ success: false, error: 'Please provide all required fields' });
    }

    const exam = new Date(examDate);
    const today = new Date();
    
    if (exam <= today) {
      return res.status(400).json({ success: false, error: 'Exam date must be in the future' });
    }

    const daysUntilExam = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));
    
    // Algorithmic logic to generate study schedule
    // Distribute subjects evenly across available days and hours
    const schedule = [];
    const totalMinutesPerDay = dailyHours * 60;
    const minutesPerSubject = Math.floor(totalMinutesPerDay / subjects.length);
    
    for (let day = 1; day <= daysUntilExam; day++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + day);
      
      const dailyTasks = subjects.map((subject, index) => {
        // Simple heuristic: alternate between 'Study New Concept' and 'Review/Practice'
        const topicType = day % 2 === 0 ? 'Review & Practice' : 'Study New Concept';
        return {
          subject,
          durationMinutes: minutesPerSubject,
          topic: `${subject} - ${topicType}`,
          completed: false
        };
      });

      schedule.push({
        day,
        date: currentDate,
        tasks: dailyTasks
      });
    }

    const plan = await Plan.create({
      user: req.user.id,
      title,
      subjects,
      examDate,
      dailyHours,
      schedule
    });

    res.status(201).json({
      success: true,
      data: plan
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Get all study plans for logged in user
// @route   GET /api/v1/plans
// @access  Private
const getPlans = async (req, res) => {
  try {
    const plans = await Plan.find({ user: req.user.id }).sort('-createdAt');
    res.status(200).json({
      success: true,
      count: plans.length,
      data: plans
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Get single study plan
// @route   GET /api/v1/plans/:id
// @access  Private
const getPlan = async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({ success: false, error: 'Plan not found' });
    }

    // Make sure user owns plan
    if (plan.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, error: 'Not authorized to access this plan' });
    }

    res.status(200).json({
      success: true,
      data: plan
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Update a task status
// @route   PUT /api/v1/plans/:id/tasks/:taskId
// @access  Private
const updateTaskStatus = async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({ success: false, error: 'Plan not found' });
    }

    if (plan.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, error: 'Not authorized to update this plan' });
    }

    const { completed } = req.body;
    let taskFound = false;

    // Find the task and update
    plan.schedule.forEach(day => {
      const task = day.tasks.id(req.params.taskId);
      if (task) {
        task.completed = completed;
        taskFound = true;
      }
    });

    if (!taskFound) {
      return res.status(404).json({ success: false, error: 'Task not found' });
    }

    await plan.save();

    res.status(200).json({
      success: true,
      data: plan
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

module.exports = {
  generatePlan,
  getPlans,
  getPlan,
  updateTaskStatus
};
