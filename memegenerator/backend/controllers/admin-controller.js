const Meme = require("../models/meme");
const Comment = require("../models/comment");
// const Reaction = require("../models/reaction-model");

// Admin delete any meme
const deleteMemeAdmin = async (req, res) => {
  try {
    const { memeId } = req.params;
    const meme = await Meme.findByIdAndDelete(memeId);

    if (!meme) return res.status(404).json({ message: "Meme not found" });

    res.json({ message: "Meme deleted by admin" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin delete any comment
const deleteCommentAdmin = async (req, res) => {
  try {
    const { commentId } = req.params;
    const comment = await Comment.findByIdAndDelete(commentId);

    if (!comment) return res.status(404).json({ message: "Comment not found" });

    res.json({ message: "Comment deleted by admin" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin delete any reaction
/*const deleteReactionAdmin = async (req, res) => {
  try {
    const { reactionId } = req.params;
    const reaction = await Reaction.findByIdAndDelete(reactionId);

    if (!reaction) return res.status(404).json({ message: "Reaction not found" });

    res.json({ message: "Reaction deleted by admin" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};*/

module.exports = {
  deleteMemeAdmin,
  deleteCommentAdmin

};
