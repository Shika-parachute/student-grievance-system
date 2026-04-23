const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const {
  createGrievance,
  getGrievances,
  deleteGrievance
} = require("../controllers/grievanceController");

router.post("/", auth, createGrievance);
router.get("/", auth, getGrievances);
router.delete("/:id", auth, deleteGrievance);

module.exports = router;