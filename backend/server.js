const express = require('express');
const cors = require('cors');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (no MongoDB required)
let tasks = [
  {
    _id: '1',
    title: 'Design Homepage',
    description: 'Create responsive homepage layout with modern design',
    status: 'in-progress',
    priority: 'high',
    projectId: '1',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  },
  {
    _id: '2',
    title: 'Implement Authentication',
    description: 'Add user login and registration system',
    status: 'pending',
    priority: 'high',
    projectId: '1',
    createdAt: new Date('2024-01-19'),
    updatedAt: new Date('2024-01-19')
  },
  {
    _id: '3',
    title: 'Database Schema',
    description: 'Design and implement database structure',
    status: 'completed',
    priority: 'medium',
    projectId: '1',
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-18')
  }
];

let projects = [
  {
    _id: '1',
    name: 'E-commerce Platform',
    description: 'Complete online shopping platform with payment integration',
    status: 'active',
    progress: 65,
    startDate: '2024-01-01',
    deadline: '2024-03-01',
    priority: 'high',
    team: ['John Doe', 'Jane Smith', 'Mike Johnson'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-20')
  },
  {
    _id: '2',
    name: 'Mobile App Development',
    description: 'Cross-platform mobile application for iOS and Android',
    status: 'planning',
    progress: 15,
    startDate: '2024-02-01',
    deadline: '2024-05-01',
    priority: 'medium',
    team: ['Sarah Wilson', 'Alex Brown'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    _id: '3',
    name: 'Data Analytics Dashboard',
    description: 'Real-time analytics dashboard for business intelligence',
    status: 'completed',
    progress: 100,
    startDate: '2023-12-01',
    deadline: '2024-01-15',
    priority: 'low',
    team: ['David Lee'],
    createdAt: new Date('2023-12-01'),
    updatedAt: new Date('2024-01-15')
  }
];

let nextTaskId = 4;
let nextProjectId = 4;

// TASK ROUTES

// GET all tasks (READ)
app.get('/api/tasks', (req, res) => {
  try {
    const { projectId } = req.query;
    const filteredTasks = projectId 
      ? tasks.filter(task => task.projectId === projectId)
      : tasks;
    res.json(filteredTasks);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching tasks' });
  }
});

// GET single task by ID (READ)
app.get('/api/tasks/:id', (req, res) => {
  try {
    const task = tasks.find(t => t._id === req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching task' });
  }
});

// CREATE new task
app.post('/api/tasks', (req, res) => {
  try {
    const { title, description, status, priority, projectId } = req.body;
    
    // Validation
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const newTask = {
      _id: nextTaskId.toString(),
      title,
      description: description || '',
      status: status || 'pending',
      priority: priority || 'medium',
      projectId: projectId || '1',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    tasks.push(newTask);
    nextTaskId++;
    
    console.log('✅ Task created:', newTask);
    res.status(201).json(newTask);
  } catch (error) {
    console.error('❌ Error creating task:', error);
    res.status(500).json({ error: 'Error creating task' });
  }
});

// UPDATE task by ID
app.put('/api/tasks/:id', (req, res) => {
  try {
    const { title, description, status, priority } = req.body;
    
    const taskIndex = tasks.findIndex(t => t._id === req.params.id);
    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const updatedTask = {
      ...tasks[taskIndex],
      title: title || tasks[taskIndex].title,
      description: description !== undefined ? description : tasks[taskIndex].description,
      status: status || tasks[taskIndex].status,
      priority: priority || tasks[taskIndex].priority,
      updatedAt: new Date()
    };

    tasks[taskIndex] = updatedTask;
    
    console.log('✅ Task updated:', updatedTask);
    res.json(updatedTask);
  } catch (error) {
    console.error('❌ Error updating task:', error);
    res.status(500).json({ error: 'Error updating task' });
  }
});

// DELETE task by ID
app.delete('/api/tasks/:id', (req, res) => {
  try {
    const taskIndex = tasks.findIndex(t => t._id === req.params.id);
    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const deletedTask = tasks[taskIndex];
    tasks.splice(taskIndex, 1);
    
    console.log('✅ Task deleted:', deletedTask);
    res.json({ message: 'Task deleted successfully', task: deletedTask });
  } catch (error) {
    console.error('❌ Error deleting task:', error);
    res.status(500).json({ error: 'Error deleting task' });
  }
});

// PROJECT ROUTES

// GET all projects (READ)
app.get('/api/projects', (req, res) => {
  try {
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching projects' });
  }
});

// GET single project by ID (READ)
app.get('/api/projects/:id', (req, res) => {
  try {
    const project = projects.find(p => p._id === req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    // Add tasks count to project
    const projectTasks = tasks.filter(task => task.projectId === req.params.id);
    const projectWithTasks = {
      ...project,
      tasks: projectTasks,
      taskCount: projectTasks.length,
      completedTasks: projectTasks.filter(task => task.status === 'completed').length
    };
    
    res.json(projectWithTasks);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching project' });
  }
});

// CREATE new project
app.post('/api/projects', (req, res) => {
  try {
    const { name, description, status, priority, team, deadline } = req.body;
    
    // Validation
    if (!name) {
      return res.status(400).json({ error: 'Project name is required' });
    }

    const newProject = {
      _id: nextProjectId.toString(),
      name,
      description: description || '',
      status: status || 'planning',
      progress: 0,
      startDate: new Date(),
      deadline: deadline || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
      priority: priority || 'medium',
      team: team || [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    projects.push(newProject);
    nextProjectId++;
    
    console.log('✅ Project created:', newProject);
    res.status(201).json(newProject);
  } catch (error) {
    console.error('❌ Error creating project:', error);
    res.status(500).json({ error: 'Error creating project' });
  }
});

// UPDATE project by ID
app.put('/api/projects/:id', (req, res) => {
  try {
    const { name, description, status, priority, team, deadline, progress } = req.body;
    
    const projectIndex = projects.findIndex(p => p._id === req.params.id);
    if (projectIndex === -1) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const updatedProject = {
      ...projects[projectIndex],
      name: name || projects[projectIndex].name,
      description: description !== undefined ? description : projects[projectIndex].description,
      status: status || projects[projectIndex].status,
      priority: priority || projects[projectIndex].priority,
      team: team || projects[projectIndex].team,
      deadline: deadline || projects[projectIndex].deadline,
      progress: progress !== undefined ? progress : projects[projectIndex].progress,
      updatedAt: new Date()
    };

    projects[projectIndex] = updatedProject;
    
    console.log('✅ Project updated:', updatedProject);
    res.json(updatedProject);
  } catch (error) {
    console.error('❌ Error updating project:', error);
    res.status(500).json({ error: 'Error updating project' });
  }
});

// DELETE project by ID
app.delete('/api/projects/:id', (req, res) => {
  try {
    const projectIndex = projects.findIndex(p => p._id === req.params.id);
    if (projectIndex === -1) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const deletedProject = projects[projectIndex];
    projects.splice(projectIndex, 1);
    
    // Also delete all tasks associated with this project
    tasks = tasks.filter(task => task.projectId !== req.params.id);
    
    console.log('✅ Project deleted:', deletedProject);
    res.json({ message: 'Project deleted successfully', project: deletedProject });
  } catch (error) {
    console.error('❌ Error deleting project:', error);
    res.status(500).json({ error: 'Error deleting project' });
  }
});

// DASHBOARD ROUTES

// GET dashboard statistics
app.get('/api/dashboard/stats', (req, res) => {
  try {
    const stats = {
      totalProjects: projects.length,
      activeProjects: projects.filter(p => p.status === 'active').length,
      completedProjects: projects.filter(p => p.status === 'completed').length,
      planningProjects: projects.filter(p => p.status === 'planning').length,
      totalTasks: tasks.length,
      completedTasks: tasks.filter(t => t.status === 'completed').length,
      inProgressTasks: tasks.filter(t => t.status === 'in-progress').length,
      pendingTasks: tasks.filter(t => t.status === 'pending').length,
      highPriorityTasks: tasks.filter(t => t.priority === 'high').length,
      mediumPriorityTasks: tasks.filter(t => t.priority === 'medium').length,
      lowPriorityTasks: tasks.filter(t => t.priority === 'low').length
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dashboard stats' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Project Management API is running',
    timestamp: new Date().toISOString(),
    stats: {
      totalProjects: projects.length,
      totalTasks: tasks.length
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Project Management API Server running on port ${PORT}`);
  console.log(`📊 API Endpoints:`);
  console.log(`   TASKS:`);
  console.log(`   GET    /api/tasks        - Get all tasks`);
  console.log(`   GET    /api/tasks/:id    - Get single task`);
  console.log(`   POST   /api/tasks        - Create new task`);
  console.log(`   PUT    /api/tasks/:id    - Update task`);
  console.log(`   DELETE /api/tasks/:id    - Delete task`);
  console.log(`   PROJECTS:`);
  console.log(`   GET    /api/projects     - Get all projects`);
  console.log(`   GET    /api/projects/:id - Get single project`);
  console.log(`   POST   /api/projects     - Create new project`);
  console.log(`   PUT    /api/projects/:id - Update project`);
  console.log(`   DELETE /api/projects/:id - Delete project`);
  console.log(`   DASHBOARD:`);
  console.log(`   GET    /api/dashboard/stats - Get dashboard statistics`);
  console.log(`   GET    /api/health       - Health check`);
  console.log(`💾 Sample data loaded: ${projects.length} projects, ${tasks.length} tasks`);
});
