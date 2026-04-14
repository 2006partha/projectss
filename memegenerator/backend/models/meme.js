const mongoose = require("mongoose");
const FileSchema = new mongoose.Schema({
  url: String,
  originalname: String,
  mimetype: String,
  size: Number,
});
const memeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    media: [
     FileSchema
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ✅ Reactions (instead of simple likes)
    reactions: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        type: {
          type: String,
          enum: ["like", "love", "haha", "sad", "angry", "wow"]
        },
        createdAt: { type: Date, default: Date.now },
      },
    ],

    // ✅ Just reference comments (separate model)
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Meme", memeSchema);
