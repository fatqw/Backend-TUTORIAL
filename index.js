import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";

const server = express();

// Fix for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
server.use(express.static(path.join(__dirname, "Public")));
server.use(express.urlencoded({ extended: true }));
server.use(cookieParser());

server.set("view engine", "ejs");

// MongoDB Connection
const uri = "mongodb+srv://ItsMe:asdf123@cluster0.vkz8dv2.mongodb.net/";

mongoose
  .connect(uri, {
    dbName: "Backend",
  })
  .then(() => console.log("✅ Database Connected!! ^_^"))
  .catch((err) => console.error("❌ Database Connection Error:", err));

// Schema & Model
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const User = mongoose.model("User", UserSchema);

// Authentication Middleware
const isAuthenticated = async (req, res, next) => {
  try {
    console.log("Cookies:", req.cookies.token);

    if (req.cookies.token) {

      const user = await User.findById(req.cookies.token);

      if (!user) {
        return res.render("LogIn"); 
      }

      req.user = user;
      next();
    } else {
      res.render("LogIn");
    }
  } catch (err) {
    console.error("Auth Error:", err);
    res.render("LogIn");
  }
};

// Routes
server.post("/login", async (req, res) => {
  console.log("Login Form Data:", req.body);

  const { name, email } = req.body;

  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({ name, email });
  }

  // Store MongoDB user _id in cookie
  res.cookie("token", user._id.toString(), {
    httpOnly: true,
    expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
  });

  res.redirect("/");
});

server.get("/", isAuthenticated, (req, res) => {
  console.log("Current user:", req.user);
  res.render("LogOut", { name: req.user.name });
});

server.get("/logout", (req, res) => {
  res.clearCookie("token"); 
  res.redirect("/");
});

// Start server
server.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000/");
});
