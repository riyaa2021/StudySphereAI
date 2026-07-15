const { body } =
 require("express-validator");

const validate =
 require("../middlewares/validation.middleware");

const summarizeValidation = [

 body("noteId")
  .notEmpty()
  .withMessage(
   "Note ID is required"
  ),

 validate,

];

const chatValidation = [

 body("noteId")
  .notEmpty()
  .withMessage(
   "Note ID is required"
  ),

 body("question")
  .trim()
  .notEmpty()
  .withMessage(
   "Question is required"
  ),

 validate,

];

module.exports = {

 summarizeValidation,

 chatValidation,

};