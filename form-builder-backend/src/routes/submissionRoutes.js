const express = require("express");
const router = express.Router();
const submissionController = require("../controllers/submissionController");

router.post("/:id/submissions", submissionController.createSubmission);
router.get("/:id/submissions", submissionController.getSubmissions);

module.exports = router;
