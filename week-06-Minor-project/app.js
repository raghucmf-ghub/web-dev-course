const express = require('express');
const cors = require('cors');
const requestLogger = require('./middleware/logger');
const postRoutes = require('./routes/postRoutes');
const { notFoundHandler, globalErrorHandler } = require('./middleware/errorHandler');

const app = express();

// Built-in & third-party middleware
app.use(cors());
app.use(express.json());

// Custom logging middleware
app.use(requestLogger);

// Root welcome endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Blog REST API (Week 06 Minor Project)',
    endpoints: {
      getAllPosts: 'GET /posts',
      getSinglePost: 'GET /posts/:id',
      createPost: 'POST /posts',
      updatePost: 'PUT /posts/:id',
      deletePost: 'DELETE /posts/:id',
    },
  });
});

// Blog routes
app.use('/posts', postRoutes);

// 404 and Error handling middleware
app.use(notFoundHandler);
app.use(globalErrorHandler);

module.exports = app;
