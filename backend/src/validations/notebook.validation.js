const { body } =
 require("express-validator");

const validate =
 require(
  "../middlewares/validation.middleware"
 );

 const createNotebookValidation = [

 body("title")
  .trim()
  .notEmpty()
  .withMessage(
   "Title is required"
  )
  .isLength({
   max: 100,
  })
  .withMessage(
   "Title cannot exceed 100 characters"
  ),

 validate,

];

const updateNotebookValidation = [

 body("title")
  .optional()
  .trim()
  .isLength({
   max:100,
  })
  .withMessage(
   "Title cannot exceed 100 characters"
  ),

 validate,

];

module.exports = {
 createNotebookValidation,
 updateNotebookValidation,
};