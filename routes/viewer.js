const express = require('express');
const { authenticate, isViewer } = require('../middleware/auth');

const router = express.Router();

// Apply authentication and viewer role check middleware to all routes
router.use(authenticate, isViewer);

// @route   GET api/viewer/content
// @desc    Get content that viewers can see
// @access  Private/Viewer
router.get('/content', (req, res) => {
  // In a real application, this would fetch published content from a database
  // For this example, we'll return mock data
  res.json({
    message: 'Viewer access granted',
    content: [
      { id: 1, title: 'Article 1', body: 'Content for article 1' },
      { id: 2, title: 'Article 2', body: 'Content for article 2' },
      { id: 3, title: 'Article 3', body: 'Content for article 3' }
    ]
  });
});

// @route   GET api/viewer/content/:id
// @desc    Get specific content item
// @access  Private/Viewer
router.get('/content/:id', (req, res) => {
  // In a real application, this would fetch a specific content item from a database
  // For this example, we'll return mock data
  const contentId = req.params.id;
  
  res.json({
    message: 'Content retrieved successfully',
    content: {
      id: contentId,
      title: `Article ${contentId}`,
      body: `Detailed content for article ${contentId}`,
      publishedAt: new Date().toISOString()
    }
  });
});

// @route   GET api/viewer/profile
// @desc    Get viewer profile and preferences
// @access  Private/Viewer
router.get('/profile', (req, res) => {
  res.json({
    message: 'Profile retrieved successfully',
    profile: {
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role
      },
      preferences: {
        theme: 'light',
        notifications: true,
        language: 'en'
      }
    }
  });
});

module.exports = router;