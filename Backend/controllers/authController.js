const User = require("../module/User");
const bcrypt = require("bcrypt");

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