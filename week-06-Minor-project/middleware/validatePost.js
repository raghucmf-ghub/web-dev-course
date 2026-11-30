// Middleware to validate blog post inputs
const validatePostInput = (req, res, next) => {
  const { title, content, author, category } = req.body;

  // For creating a new post (POST), all required fields must be present
  if (req.method === 'POST') {
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Title is required and cannot be empty.',
      });
    }
    if (!content || content.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Content is required and cannot be empty.',
      });
    }
    if (!author || author.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Author name is required and cannot be empty.',
      });
    }
    if (!category || category.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Category is required and cannot be empty.',
      });
    }
  }

  // For updating a post (PUT), at least one valid field should be provided and not blank
  if (req.method === 'PUT') {
    if (
      title === undefined &&
      content === undefined &&
      author === undefined &&
      category === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one field (title, content, author, or category) to update.',
      });
    }

    if (title !== undefined && title.trim() === '') {
      return res.status(400).json({ success: false, message: 'Title cannot be empty.' });
    }
    if (content !== undefined && content.trim() === '') {
      return res.status(400).json({ success: false, message: 'Content cannot be empty.' });
    }
    if (author !== undefined && author.trim() === '') {
      return res.status(400).json({ success: false, message: 'Author name cannot be empty.' });
    }
    if (category !== undefined && category.trim() === '') {
      return res.status(400).json({ success: false, message: 'Category cannot be empty.' });
    }
  }

  next();
};

module.exports = validatePostInput;
