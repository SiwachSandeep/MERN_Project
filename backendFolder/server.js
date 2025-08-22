require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const agentRoutes = require("./routes/agents");
const listRoutes = require("./routes/lists");
const User = require("./models/User"); // ✅ Import User model

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api/lists", listRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    // ✅ Create default admin if not exists
    const existingAdmin = await User.findOne({ email: "admin@test.com" });
    if (!existingAdmin) {
      const admin = new User({ email: "admin@test.com", password: "123456" });
      await admin.save();
      console.log("✅ Default admin created: admin@test.com / 123456");
    }
  })
  .catch(err => console.error("MongoDB connection error:", err));

// Start server
app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
