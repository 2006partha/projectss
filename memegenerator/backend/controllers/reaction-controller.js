// controllers/reaction-controller.js

const Meme = require("../models/meme");

// Add / update reaction
const addReaction = async (req, res) => {
  try {
    const { memeId } = req.params;
    const { type } = req.body;

    const meme = await Meme.findById(memeId);
    if (!meme) return res.status(404).json({ message: "Meme not found" });

    // check if user already reacted
    const existingIndex = meme.reactions.findIndex(
      r => r.user.toString() === req.user.userId
    );

    if (existingIndex >= 0) {
      // update existing reaction
      meme.reactions[existingIndex].type = type;
      meme.reactions[existingIndex].createdAt = new Date();
    } else {
      // add new reaction
      meme.reactions.push({
        user: req.user.userId,
        type
      });
    }

    await meme.save();
    res.status(200).json({ message: "Reaction added/updated", reactions: meme.reactions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Get reactions of a meme
const getReactions = async (req, res) => {
  try {
    const { memeId } = req.params;
    const meme = await Meme.findById(memeId).populate("reactions.user", "username");
    if (!meme) return res.status(404).json({ message: "Meme not found" });
    res.json(meme.reactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addReaction, getReactions };
