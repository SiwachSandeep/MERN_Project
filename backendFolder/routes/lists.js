const express = require("express");
const multer = require("multer");
const xlsx = require("xlsx");
const Agent = require("../models/Agent");
const List = require("../models/List");
const auth = require("../middleware/auth");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet);

    const agents = await Agent.find();
    if (agents.length < 1) return res.status(400).json({ message: "No agents found" });

    let index = 0;
    for (let item of data) {
      const agent = agents[index % agents.length];
      const list = new List({
        agentId: agent._id,
        firstname: item.FirstName,
        phone: item.Phone,
        notes: item.Notes,
      });
      await list.save();
      index++;
    }

    res.json({ message: "List distributed successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
