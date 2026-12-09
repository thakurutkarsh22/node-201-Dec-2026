const express = require("express");
const router = express.Router();
const { createBlog, getBlog, updateBlog, deleteBlog, getBlogById } = require("../Controllers/BlogsController");

router.post("/", createBlog);
router.get("/", getBlog);
router.get("/:id", getBlogById);
router.put("/:id", updateBlog);
router.delete("/:id", deleteBlog);




module.exports = router;