// controllers/comment-controller.js
const mongoose = require("mongoose");

const Comment = require("../models/comment");
const Meme = require("../models/meme");

// 1. Create top-level comment
const addComment = async (req, res) => {
  try {
    const { memeId } = req.params;
    const { text } = req.body;

    const comment = new Comment({
      meme: memeId,
      user: req.user.userId,
      text,
      parentComment: null
    });

    await comment.save();

    // Optional: link comment to meme (if your Meme schema has comments array)
    await Meme.findByIdAndUpdate(memeId, { $push: { comments: comment._id } });

    res.status(201).json({ message: "Comment created", comment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. Add reply to a comment
const addReply = async (req, res) => {
  try {
    const { memeId, commentId } = req.params;
    const { text } = req.body;

    // check if parent comment exists
    const parent = await Comment.findById(commentId);
    if (!parent) return res.status(404).json({ message: "Parent comment not found" });

    const reply = new Comment({
      meme: memeId,
      user: req.user.userId,
      text,
      parentComment: commentId
    });

    await reply.save();
    res.status(201).json({ message: "Reply added", reply });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Helper: Build nested tree recursively
function buildTree(comments, parentId = null) {
  return comments
    .filter(c => {
      if (parentId === null) {
        return !c.parentComment; // top-level
      }
      return c.parentComment && String(c.parentComment) === String(parentId);
    })
    .map(c => ({
      _id: c._id,
      text: c.text,
      user: c.user,
      createdAt: c.createdAt,
      replies: buildTree(comments, c._id)
    }));
}

// 3. Get all comments (nested tree) for a meme
const getComments = async (req, res) => {
  try {
    const { memeId } = req.params;

    // ensure memeId is valid
    if (!mongoose.Types.ObjectId.isValid(memeId)) {
      return res.status(400).json({ message: "Invalid memeId" });
    }

    // get all comments of meme
    const comments = await Comment.find({ meme: memeId })
      .populate("user", "username email");

    if (!comments.length) {
      return res.json([]); // no comments
    }

    // build nested tree
    const nested = buildTree(comments);

    res.json(nested);
  } catch (err) {
    console.error("getComments error:", err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addComment,
  addReply,
  getComments
};
