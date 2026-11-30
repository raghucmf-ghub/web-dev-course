const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '..', 'data', 'posts.json');

// Read all posts from data/posts.json
const readPostsFromFile = () => {
  try {
    if (!fs.existsSync(dataFilePath)) {
      fs.writeFileSync(dataFilePath, JSON.stringify([], null, 2));
      return [];
    }
    const rawData = fs.readFileSync(dataFilePath, 'utf-8');
    return JSON.parse(rawData || '[]');
  } catch (error) {
    console.error('Error reading posts file:', error);
    return [];
  }
};

// Save updated posts array back to data/posts.json
const writePostsToFile = (posts) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(posts, null, 2), 'utf-8');
};

module.exports = {
  readPostsFromFile,
  writePostsToFile,
};
