const express = require("express");
const authmiddleware = require("../middlewares/auth-middleware");
const adminmiddleware = require("../middlewares/admin-middleware");
const { deleteMemeAdmin, deleteCommentAdmin } = require("../controllers/admin-controller");

const router = express.Router();

// Admin can delete any meme
router.delete("/meme/:memeId", authmiddleware, adminmiddleware, deleteMemeAdmin);

// Admin can delete any comment
router.delete("/comment/:commentId", authmiddleware, adminmiddleware, deleteCommentAdmin);

module.exports = router;
