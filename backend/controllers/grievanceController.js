const Grievance = require("../models/Grievance");

// CREATE
exports.createGrievance = async (req, res) => {
  const { title, description } = req.body;

  const grievance = await Grievance.create({
    title,
    description,
    userId: req.user.id
  });

  res.json(grievance);
};

// GET ALL
exports.getGrievances = async (req, res) => {
  const data = await Grievance.find({ userId: req.user.id });
  res.json(data);
};

// DELETE
exports.deleteGrievance = async (req, res) => {
  await Grievance.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};