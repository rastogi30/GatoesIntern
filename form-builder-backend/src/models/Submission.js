const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    formId: { type: mongoose.Schema.Types.ObjectId, ref: "Form", required: true },
    responses: Object,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Submission", submissionSchema);
