const express =
 require("express");

const router =
 express.Router();

const {
 protect
} = require(
 "../middlewares/auth.middleware"
);

const {

 createNote,

 getNotesByNotebook,

 getNoteById,

 updateNote,

 deleteNote,

 pinNote,

 unpinNote,

 searchNotes,

} = require(
 "../controllers/note.controller"
);

const {

 createNoteValidation,

 updateNoteValidation,

} = require(
 "../validations/note.validation"
);

router.post(
 "/",
 protect,
 createNoteValidation,
 createNote
);

router.get(
 "/search",
 protect,
 searchNotes
);

router
 .route("/:id")

 .get(
  protect,
  getNoteById
 )

 .put(
  protect,
  updateNoteValidation,
  updateNote
 )

 .delete(
  protect,
  deleteNote
 );

router.patch(
 "/:id/pin",
 protect,
 pinNote
);

router.patch(
 "/:id/unpin",
 protect,
 unpinNote
);

module.exports = router;