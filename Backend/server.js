const express = require("express");
const cors = require("cors");
// const userRoutes = require("./module/User");
const dotenv = require("dotenv");


const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();


// frontend localhost url
app.use(cors({
    origin: "http://localhost:5173",
}));

app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", require("./routes/userRoutes"));
 



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});