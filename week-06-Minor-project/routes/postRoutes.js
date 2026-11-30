const express = require('express');
const router = express.Router();
const {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
} = require('../controllers/postController');
const validatePostInput = require('../middleware/validatePost');

// CRUD Routes for /posts
router.post('/', validatePostInput, createPost);
router.get('/', getAllPosts);
router.get('/:id', getPostById);
router.put('/:id', validatePostInput, updatePost);
router.delete('/:id', deletePost);

module.exports = router;
