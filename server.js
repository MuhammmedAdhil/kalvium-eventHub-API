const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const FILE = path.join(__dirname, "data", "posts.json");

app.use(cors());
app.use(express.json());

// GET all posts
app.get("/api/posts", (req, res) => {
  fs.readFile(FILE, "utf8", (err, data) => {
    if (err) return res.json([]);
    const posts = JSON.parse(data || "[]");
    res.json(posts);
  });
});

// POST new post
app.post("/api/posts", (req, res) => {
  const { content, author } = req.body;
  if (!content || !author) return res.status(400).json({ error: "Missing fields" });

  const newPost = {
    postId: Date.now().toString(),
    content,
    author,
    createdAt: new Date().toISOString(),
    likes: 0,
    status: "published"
  };

  fs.readFile(FILE, "utf8", (err, data) => {
    let posts = [];
    if (!err && data) posts = JSON.parse(data);
    posts.unshift(newPost);
    fs.writeFile(FILE, JSON.stringify(posts, null, 2), () => {
      res.status(201).json(newPost);
    });
  });
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));
