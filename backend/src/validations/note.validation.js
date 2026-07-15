const { body } =
 require("express-validator");

const validate =
 require(
  "../middlewares/validation.middleware"
 );

const createNoteValidation = [

  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 200 })
    .withMessage(
      "Title cannot exceed 200 characters"
    ),

  body("content")
    .trim()
    .notEmpty()
    .withMessage("Content is required"),

  body("notebookId")
    .notEmpty()
    .withMessage(
      "Notebook ID is required"
    ),

  validate,
];

const updateNoteValidation = [

  body("title")
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage(
      "Title cannot exceed 200 characters"
    ),

  body("content")
    .optional()
    .trim(),

  validate,
];

module.exports = {
  createNoteValidation,
  updateNoteValidation,
};