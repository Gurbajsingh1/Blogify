const express = require("express");
const path = require("path");
const mongoose=require("mongoose");
const User=require("./models/user");
const Blog=require("./models/blog");
const router=require("./routes/user");
const blogRouter=require("./routes/blog");
const cookieParser=require("cookie-parser");
const {checkForAuthenticationCookie}=require("./middlewares/auth");

//delete ka lia 
const methodOverride = require("method-override");



const PORT = 8000;
const app = express();

//1 mongo connection
mongoose.connect("mongodb://127.0.0.1:27017/blogify")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log("Error:", err));

//  2 set template engine and views directory
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// 3 middelwares
app.use(express.urlencoded({extended:false}));
app.use(express.json());
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));
app.use(async (req, res, next) => {
  res.locals.user = req.user;   // req.user ko res.locals me copy kar diya
  
  const allBlogs=await Blog.find({});
   
  res.locals.blogs = allBlogs;
  next(); // aage ke route handlers ko control de diya
});

//for images upload
 app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));
 app.use(express.static("public"));

 //deldete ka lia 
 app.use(methodOverride("_method"));


 //4 mount routes
app.get("/", async(req, res) => {

  //  const allBlogs=await Blog.find({});
  return res.render("home", {
    user: req.user,
    activePage: "home" 
  } ); // home.ejs inside ./views

  });
app.use("/",router);
app.use("/blog",blogRouter);


 
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
