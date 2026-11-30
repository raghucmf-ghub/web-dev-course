const { readPostsFromFile, writePostsToFile } = require('../models/postModel');

// @desc    Create a new blog post
// @route   POST /posts
const createPost = (req, res) => {
  const { title, content, author, category } = req.body;
  const posts = readPostsFromFile();

  // Generate a new sequential ID
  const newId = posts.length > 0 ? Math.max(...posts.map((p) => p.id)) + 1 : 1;

  const newPost = {
    id: newId,
    title: title.trim(),
    content: content.trim(),
    author: author.trim(),
    category: category.trim(),
    createdDate: new Date().toISOString(),
  };

  posts.push(newPost);
  writePostsToFile(posts);

  res.status(201).json({
    success: true,
    message: 'Blog post created successfully!',
    data: newPost,
  });
};

// @desc    Get all blog posts (supports optional ?search=, ?category=, ?page=, ?limit=)
// @route   GET /posts
const getAllPosts = (req, res) => {
  let posts = readPostsFromFile();
  const { search, category, page, limit } = req.query;

  // Bonus: Filter by category
  if (category) {
    posts = posts.filter(
      (post) => post.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Bonus: Search by title or content
  if (search) {
    const keyword = search.toLowerCase();
    posts = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(keyword) ||
        post.content.toLowerCase().includes(keyword)
    );
  }

  const totalPosts = posts.length;

  // Bonus: Optional pagination if page & limit query params are passed
  if (page && limit) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 5;
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedPosts = posts.slice(startIndex, endIndex);

    return res.status(200).json({
      success: true,
      count: paginatedPosts.length,
      totalPosts,
      currentPage: pageNum,
      totalPages: Math.ceil(totalPosts / limitNum),
      data: paginatedPosts,
    });
  }

  res.status(200).json({
    success: true,
    count: totalPosts,
    data: posts,
  });
};

// @desc    Get a single blog post by ID
// @route   GET /posts/:id
const getPostById = (req, res) => {
  const postId = parseInt(req.params.id, 10);

  if (isNaN(postId)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid post ID. Please provide a numeric ID.',
    });
  }

  const posts = readPostsFromFile();
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({
      success: false,
      message: `Blog post with ID ${postId} not found.`,
    });
  }

  res.status(200).json({
    success: true,
    data: post,
  });
};

// @desc    Update an existing blog post by ID
// @route   PUT /posts/:id
const updatePost = (req, res) => {
  const postId = parseInt(req.params.id, 10);

  if (isNaN(postId)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid post ID. Please provide a numeric ID.',
    });
  }

  const posts = readPostsFromFile();
  const postIndex = posts.findIndex((p) => p.id === postId);

  if (postIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Blog post with ID ${postId} not found.`,
    });
  }

  const { title, content, author, category } = req.body;
  const existingPost = posts[postIndex];

  // Update only the fields provided in the request
  const updatedPost = {
    ...existingPost,
    title: title !== undefined ? title.trim() : existingPost.title,
    content: content !== undefined ? content.trim() : existingPost.content,
    author: author !== undefined ? author.trim() : existingPost.author,
    category: category !== undefined ? category.trim() : existingPost.category,
  };

  posts[postIndex] = updatedPost;
  writePostsToFile(posts);

  res.status(200).json({
    success: true,
    message: 'Blog post updated successfully!',
    data: updatedPost,
  });
};

// @desc    Delete a blog post by ID
// @route   DELETE /posts/:id
const deletePost = (req, res) => {
  const postId = parseInt(req.params.id, 10);

  if (isNaN(postId)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid post ID. Please provide a numeric ID.',
    });
  }

  const posts = readPostsFromFile();
  const postIndex = posts.findIndex((p) => p.id === postId);

  if (postIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Blog post with ID ${postId} not found.`,
    });
  }

  const deletedPost = posts[postIndex];
  const remainingPosts = posts.filter((p) => p.id !== postId);
  writePostsToFile(remainingPosts);

  res.status(200).json({
    success: true,
    message: 'Blog post deleted successfully!',
    data: deletedPost,
  });
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
};
