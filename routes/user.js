const { Router } = require("express");
const  User  = require("../models/user");
const router = Router();
const bcrypt=require("bcrypt");
 const { createTokenForUser } = require("../services/auth");

// signin page
router.get("/signin", (req, res) => {
  return res.render("signin");
});

// signup page
router.get("/signup", (req, res) => {
  return res.render("signup");
});

 // user login
router.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.render("signin", { error: "User not found!" });

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).send("Invalid password");
  }

  //Create JWT Token
  const token = createTokenForUser(user);

  // Set token in cookie
  res.cookie("token", token, {
    httpOnly: true,  // JS se access na ho sake
    secure: false,   // true rakho agar HTTPS ho
    maxAge: 3600000  // 1 hour
  });

  console.log(user.fullname, "logged in");
  return res.redirect("/");
});



router.post("/signup", async (req, res) => {
   
  const { fullname, email, password,confirmPassword } = req.body;

  try {
    await User.create({ fullname, email, password,confirmPassword });
    return res.redirect("/");
  } catch (err) {
    console.error(" Error creating user:", err.message);
    return res.send("Error: " + err.message);
  }
});

router.get("/logout", (req, res) => {
   return res.clearCookie("token").redirect("/");
});

module.exports = router;
