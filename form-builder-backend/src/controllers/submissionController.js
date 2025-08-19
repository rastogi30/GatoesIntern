const Submission = require("../models/Submission");

exports.createSubmission = async (req, res) => {
  try {
    const submission = await Submission.create({
      formId: req.params.id,
      responses: req.body,
    });
    res.status(201).json(submission);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({ formId: req.params.id });
    res.json(submissions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
