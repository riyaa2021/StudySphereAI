const express = require("express");
const router = express.Router();
const {protect}=require("../middlewares/auth.middleware");
const {createNotebook,getAllNotebooks,getNotebookById,updateNotebook,deleteNotebook,} = require("../controllers/notebook.controller"
);
const {createNotebookValidation,updateNotebookValidation}=require("../validations/notebook.validation");
const {
 getNotesByNotebook
} = require(
 "../controllers/note.controller"
);


router
 .route("/")
 .post(
   protect,
   createNotebookValidation,
   createNotebook
 )
 .get(
   protect,
   getAllNotebooks
 );

router
 .route("/:id")

 .get(
   protect,
   getNotebookById
 )

 .put(
   protect,
   updateNotebookValidation,
   updateNotebook
 )

 .delete(
   protect,
   deleteNotebook
 );

router.get(
 "/:notebookId/notes",
 protect,
 getNotesByNotebook
);

 module.exports = router;