const {asyncHandler} =
 require("../utils/asyncHandler");

const ApiResponse =
 require("../utils/ApiResponse");

const noteService =
 require("../services/note.service");

const createNote =
asyncHandler(async(req,res)=>{

 const note =
  await noteService.createNote(
   req.body,
   req.user._id
  );

 res.status(201).json(
  new ApiResponse(
   201,
   "Note created successfully",
   note
  )
 );

});

const getNotesByNotebook =
asyncHandler(async(req,res)=>{

 const notes =
  await noteService
   .getNotesByNotebook(
    req.params.notebookId,
    req.user._id
   );

 res.status(200).json(
  new ApiResponse(
   200,
   "Notes fetched successfully",
   notes
  )
 );

});

const getNoteById =
asyncHandler(async(req,res)=>{

 const note =
  await noteService
   .getNoteById(
    req.params.id,
    req.user._id
   );

 res.status(200).json(
  new ApiResponse(
   200,
   "Note fetched successfully",
   note
  )
 );

});

const updateNote =
asyncHandler(async(req,res)=>{

 const note =
  await noteService
   .updateNote(
    req.params.id,
    req.body,
    req.user._id
   );

 res.status(200).json(
  new ApiResponse(
   200,
   "Note updated successfully",
   note
  )
 );

});

const deleteNote =
asyncHandler(async(req,res)=>{

 await noteService.deleteNote(
  req.params.id,
  req.user._id
 );

 res.status(200).json(
  new ApiResponse(
   200,
   "Note deleted successfully"
  )
 );

});

const pinNote =
asyncHandler(async(req,res)=>{

 const note =
  await noteService.pinNote(
   req.params.id,
   req.user._id
  );

 res.status(200).json(
  new ApiResponse(
   200,
   "Note pinned successfully",
   note
  )
 );

});

const unpinNote =
asyncHandler(async(req,res)=>{

 const note =
  await noteService.unpinNote(
   req.params.id,
   req.user._id
  );

 res.status(200).json(
  new ApiResponse(
   200,
   "Note unpinned successfully",
   note
  )
 );

});

const searchNotes =
asyncHandler(async(req,res)=>{

 const notes =
  await noteService.searchNotes(
   req.query.q,
   req.user._id
  );

 res.status(200).json(
  new ApiResponse(
   200,
   "Search completed",
   notes
  )
 );

});

module.exports = {

 createNote,

 getNotesByNotebook,

 getNoteById,

 updateNote,

 deleteNote,

 pinNote,

 unpinNote,

 searchNotes,

};