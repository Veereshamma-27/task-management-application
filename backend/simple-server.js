const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Sample data
let projects = [
  {
    _id: '1',
    name: 'E-commerce Platform',
    description: 'Complete online shopping platform',
    status: 'active',
    progress: 65,
    priority: 'high'
  },
  {
    _id: '2', 
    name: 'Mobile App Development',
    description: 'Cross-platform mobile application',
    status: 'planning',
    progress: 15,
    priority: 'medium'
  },
  {
    _id: '3',
    name: 'Data Analytics Dashboard',
    description: 'Real-time analytics dashboard',
    status: 'completed',
    progress: 100,
    priority: 'low'
  },
  {
    _id: '4',
    name: 'Marketing Website',
    description: 'Corporate marketing and branding website',
    status: 'active',
    progress: 40,
    priority: 'medium'
  }
];

let tasks = [
  {
    _id: '1',
    title: 'Design Homepage',
    description: 'Create responsive homepage layout',
    status: 'in-progress',
    priority: 'high',
    projectId: '1'
  },
  {
    _id: '2',
    title: 'Implement Authentication',
    description: 'Add user login system',
    status: 'pending',
    priority: 'high',
    projectId: '1'
  },
  {
    _id: '3',
    title: 'Database Schema',
    description: 'Design database structure',
    status: 'completed',
    priority: 'medium',
    projectId: '1'
  },
  {
    _id: '4',
    title: 'API Documentation',
    description: 'Write comprehensive API documentation',
    status: 'pending',
    priority: 'low',
    projectId: '1'
  }
];

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Project Management API is running',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/projects', (req, res) => {
  res.json(projects);
});

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/projects', (req, res) => {
  const newProject = {
    _id: (projects.length + 1).toString(),
    ...req.body,
    progress: 0,
    createdAt: new Date()
  };
  projects.push(newProject);
  res.status(201).json(newProject);
});

app.post('/api/tasks', (req, res) => {
  const newTask = {
    _id: (tasks.length + 1).toString(),
    ...req.body,
    createdAt: new Date()
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API Endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/api/health`);
  console.log(`   GET  http://localhost:${PORT}/api/projects`);
  console.log(`   GET  http://localhost:${PORT}/api/tasks`);
  console.log(`   POST http://localhost:${PORT}/api/projects`);
  console.log(`   POST http://localhost:${PORT}/api/tasks`);
});
