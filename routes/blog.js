 const { Router } = require("express");
const Blog = require("../models/blog");
const router = Router();
const multer = require("multer");
const path = require("path");
const express = require("express");
const fs = require("fs");
const Comment = require("../models/comment");

// Add Blog page
router.get("/add-new", (req, res) => {
  return res.render("addBlog", {
    user: req.user,
    activePage: "addBlog",   
  });
});

//make storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads/`));
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

//make upload
const upload = multer({ storage: storage });

//file upload
router.post("/", upload.single("coverImage"), async (req, res) => {
  console.log("File uploaded:", req.file); // <--- Debug line
  console.log("Body:", req.body);

  const { title, body } = req.body;
  const blog = await Blog.create({
    body,
    title,
    createdBy: req.user._id,
    coverImageURL: `/uploads/${req.file.filename}`,
  });
  return res.redirect(`/blog/${blog._id}`);
});

//particular blog view
router.get("/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate("createdBy");
  const comments = await Comment.find({ blogId: req.params.id }).populate(
    "createdBy"
  );

  res.render("blog", {
    user: req.user,
    blog,
    comments,
    activePage: "blog",   //  Added
  });
});

//comments
router.post("/comment/:blogId", async (req, res) => {
  await Comment.create({
    content: req.body.content,
    blogId: req.params.blogId,
    createdBy: req.user._id,
  });

  res.redirect(`/blog/${req.params.blogId}`);
});

module.exports = router;
