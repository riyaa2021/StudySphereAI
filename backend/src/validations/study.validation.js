const { body } = require("express-validator");
const validate = require("../middlewares/validation.middleware");

const startValidation = [
  body("notebookId").notEmpty().withMessage("notebookId is required"),
  body("mode").optional().isIn(["normal", "pomodoro"]).withMessage("Invalid mode"),
  validate,
];

module.exports = {
  startValidation,
};
