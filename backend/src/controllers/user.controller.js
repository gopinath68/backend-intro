import { User } from "../models/user.model.js";

// Register user
const registerUser = async (req, res) => {
  try {
    console.log("registerUser body:", req.body); // debug (remove in prod)

    let { username, email, password } = req.body;
    console.log("username,email,password", username, email, password);
    // Normalize & trim
    username = typeof username === "string" ? username.trim() : "";
    email = typeof email === "string" ? email.trim().toLowerCase() : "";
    password = typeof password === "string" ? password.trim() : "";

    console.log("username,email,password", username, email, password);

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Optional: basic email format check
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ message: "Invalid email format." });
    }

    // Check if user exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists." });
    }

    // Create user (assumes hashing in model pre-save)
    const user = await User.create({
      username,
      email,
      password,
      loggedIn: false,
    });

    return res.status(201).json({
      message: "User registered.",
      user: { id: user._id, email: user.email, username: user.username },
    });
  } catch (error) {
    console.error("registerUser error:", error);
    return res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

// Login user
const loginUser = async (req, res) => {
  try {
    let { email, password } = req.body ?? {};
    email = typeof email === "string" ? email.trim().toLowerCase() : "";
    password = typeof password === "string" ? password.trim() : "";

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email }).select("+password"); // select password if compare needs it
    if (!user) return res.status(400).json({ message: "Invalid credentials." });

    const isMatch = await user.comparePassword(password); // assumes model method
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials." });

    // mark user as logged in (optional depending on your auth design)
    user.loggedIn = true;
    await user.save();

    // TODO: issue JWT / set cookie here if using token-based auth

    return res.status(200).json({
      message: "User logged in.",
      user: { id: user._id, email: user.email, username: user.username },
    });
  } catch (error) {
    console.error("loginUser error:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

// Logout user
const logoutUser = async (req, res) => {
  try {
    let { email } = req.body ?? {};
    email = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!email) return res.status(400).json({ message: "Email is required." });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found." });

    // Example: set loggedIn false (or destroy session / invalidate token)
    user.loggedIn = false;
    await user.save();

    // If using cookies/tokens: clear cookie / blacklist token here

    return res.status(200).json({ message: "Logout successful." });
  } catch (error) {
    console.error("logoutUser error:", error);
    return res
      .status(500)
      .json({ message: "Internal server error.", error: error.message });
  }
};

export { registerUser, loginUser, logoutUser };
