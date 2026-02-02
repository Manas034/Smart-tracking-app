const User = require("../models/User");
const bycrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

exports.register = async (req, res) =>{
  try {
    const {name, email, password} = req.body;

    //1. Check all fields are provided
    if(!name || !email || !password){
      return res.status(400).json({message: "Please enter all fields"});
    }

    //2. Check if user already exists
    const existingUser = await User.findOne({email});
    if(existingUser){
      return res.status(400).json({message: "User already exists"});
    }

    //3. Hash password
    const salt = await bycrypt.genSalt(10);
    const hashedPassword = 
    await bycrypt.hash(password, salt);

    //4. Save User
    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({message: "User registered successfully"});
  } catch (error){
    res.status(500).json({message: "Server Error"});
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check inputs
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Find user
    const user = await User.findOne({ email });

    // 🚨 VERY IMPORTANT CHECK
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 4. Generate JWT
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};
