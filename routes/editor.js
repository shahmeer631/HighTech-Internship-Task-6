const express = require('express');
const { authenticate, isEditor } = require('../middleware/auth');

const router = express.Router();

// Apply authentication and editor role check middleware to all routes
router.use(authenticate, isEditor);

// @route   GET api/editor/content
// @desc    Get content that editors can manage
// @access  Private/Editor
router.get('/content', (req, res) => {
  // In a real application, this would fetch content from a database
  // For this example, we'll return mock data
  res.json({
    message: 'Editor access granted',
    content: [
      { id: 1, title: 'Article 1', body: 'Content for article 1', status: 'published' },
      { id: 2, title: 'Article 2', body: 'Content for article 2', status: 'draft' },
      { id: 3, title: 'Article 3', body: 'Content for article 3', status: 'review' }
    ]
  });
});

// @route   POST api/editor/content
// @desc    Create new content
// @access  Private/Editor
router.post('/content', (req, res) => {
  // In a real application, this would save content to a database
  // For this example, we'll just echo back the request with a success message
  const { title, body } = req.body;
  
  if (!title || !body) {
    return res.status(400).json({ message: 'Title and body are required' });
  }
  
  res.status(201).json({
    message: 'Content created successfully',
    content: {
      id: Date.now(), // Mock ID generation
      title,
      body,
      status: 'draft',
      createdBy: req.user.id
    }
  });
});

// @route   PUT api/editor/content/:id
// @desc    Update existing content
// @access  Private/Editor
router.put('/content/:id', (req, res) => {
  // In a real application, this would update content in a database
  // For this example, we'll just echo back the request with a success message
  const { title, body, status } = req.body;
  const contentId = req.params.id;
  
  if (!title && !body && !status) {
    return res.status(400).json({ message: 'At least one field to update is required' });
  }
  
  res.json({
    message: 'Content updated successfully',
    content: {
      id: contentId,
      title: title || 'Original title',
      body: body || 'Original body',
      status: status || 'draft',
      updatedBy: req.user.id,
      updatedAt: new Date().toISOString()
    }
  });
});

// @route   DELETE api/editor/content/:id
// @desc    Delete content
// @access  Private/Editor
router.delete('/content/:id', (req, res) => {
  // In a real application, this would delete content from a database
  // For this example, we'll just return a success message
  const contentId = req.params.id;
  
  res.json({
    message: 'Content deleted successfully',
    contentId
  });
});

module.exports = router;