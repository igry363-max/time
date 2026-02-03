const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// GET /api/projects?userId=xxx
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    const projects = await Project.find({ userId });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/projects
router.post('/', async (req, res) => {
  try {
    const project = new Project({
      ...req.body,
      userId: req.body.userId
    });
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/projects/:id/goals
router.post('/:id/goals', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    const newGoal = {
      id: Date.now().toString(),
      text: req.body.goal.text,
      deadline: req.body.goal.deadline,
      completed: false
    };
    
    project.goals.push(newGoal);
    await project.save();
    
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
