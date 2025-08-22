const express = require("express");
const Agent = require("../models/Agent");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const agent = new Agent(req.body);
    await agent.save();
    res.json({ message: "Agent added" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
