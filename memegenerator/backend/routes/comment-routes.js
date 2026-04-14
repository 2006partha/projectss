// routes/comment-routes.js
const express = require("express");
const router = express.Router();
const { addComment, getComments,addReply } = require("../controllers/comment-controller");
const { addReaction, getReactions } = require("../controllers/reaction-controller");
const authmiddleware = require("../middlewares/auth-middleware");

// Add comment
router.post("/comment/:memeId", authmiddleware, addComment);

// Get comments for a meme
router.get("/getcomment/:memeId", authmiddleware, getComments);
// Add reaction
router.post("/:memeId/reactions", authmiddleware, addReaction);
router.post("/:memeId/comment/:commentId/reply", authmiddleware, addReply);
// Get reactions for meme
router.get("/:memeId/reactions/:reactionId", authmiddleware, getReactions);
module.exports = router;
