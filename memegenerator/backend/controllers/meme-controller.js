// controllers/meme-controller.js
const Meme = require("../models/meme");
const { uploadToCloudinary } = require("../utils/cloudinary-helper");
const fs = require("fs");

// CREATE Meme
const createMeme = async (req, res) => {
  try {
    console.log("DEBUG req.files:", req.files);
console.log("DEBUG req.body:", req.body);

    const { title, description } = req.body;
    const uploadedFiles = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.path, "memes");
     uploadedFiles.push({
          url: result.secure_url,
          originalname: file.originalname,
          mimetype: file.mimetype,
          size: file.size,
        });

      }
    }

    const meme = new Meme({
      title,
      description,
      media: uploadedFiles,
      createdBy: req.user.userId,
    });

    await meme.save();
    res.status(201).json({ message: "Meme created successfully", meme });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// READ Meme (all memes for feed)
const getAllMemes = async (req, res) => {
  try {
    const memes = await Meme.find().populate("createdBy", "username role").populate("reactions.user", "username").sort({ createdAt: -1 });
    res.json(memes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// EDIT Meme
const editMeme = async (req, res) => {
  try {
    const { memeId } = req.params;
    const { title, description } = req.body;

    const meme = await Meme.findById(memeId);
    if (!meme) return res.status(404).json({ message: "Meme not found" });

    // Only creator or admin
    if (meme.createdBy.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (title) meme.title = title;
    if (description) meme.description = description;

    // Optional new media upload
    if (req.files && req.files.length > 0) {
      const uploadedFiles = [];
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.path, "memes");
      uploadedFiles.push({
          url: result.secure_url,
          originalname: file.originalname,
          mimetype: file.mimetype,
          size: file.size,
        });

      }
      meme.media = uploadedFiles; // replace old media
    }

    await meme.save();
    res.json({ message: "Meme updated successfully", meme });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE Meme
const deleteMeme = async (req, res) => {
  try {
    const { memeId } = req.params;

    const meme = await Meme.findById(memeId);
    if (!meme) return res.status(404).json({ message: "Meme not found" });

    // Only creator or admin
    if (meme.createdBy.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Meme.findByIdAndDelete(memeId);
    res.json({ message: "Meme deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// GET single meme by ID
const getMemeById = async (req, res) => {
  try {
    const { memeId } = req.params;
    const meme = await Meme.findById(memeId).populate("createdBy", "username role").populate("reactions.user", "username");
    if (!meme) return res.status(404).json({ message: "Meme not found" });
    res.json(meme);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createMeme, getAllMemes, editMeme, deleteMeme,getMemeById };
