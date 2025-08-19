const mongoose = require("mongoose");

const fieldSchema = new mongoose.Schema({
  type: { type: String, required: true },
  label: { type: String, required: true },
  required: { type: Boolean, default: false },
  placeholder: String,
  options: [String],
});

const formSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    thankYouMessage: String,
    fields: [fieldSchema],
    status: { type: String, enum: ["draft", "published"], default: "draft" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Form", formSchema);
