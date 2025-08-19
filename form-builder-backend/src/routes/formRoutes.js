const express = require("express");
const router = express.Router();
const formController = require("../controllers/formController");

router.post("/", formController.createForm);
router.get("/", formController.getForms);
router.get("/:id", formController.getFormById);

module.exports = router;
