const User = require("../module/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        //check all fields
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        //check user already exits
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "User already registered" });
        }

        //hash password
        const hashedPassword = await bcrypt.hash(password, 12);


        //save user to database
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });
        await newUser.save();
        return res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        //check all fields
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        //find user by email    
        const user = await User.findOne({ email: email.toLowerCase().trim() });


        if (!user) {
            return res.status(401).json({ message: "user not registered" });
        }

        //compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password);

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        //generate token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            token, user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login failed:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}