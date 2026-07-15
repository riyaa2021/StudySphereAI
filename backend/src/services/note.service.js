const Note =
 require("../models/note.model");

const Notebook =
 require("../models/notebook.model");

const ApiError =
 require("../utils/ApiError");

 const createNote = async (
  noteData,
  userId
) => {

  const notebook =
    await Notebook.findOne({
      _id: noteData.notebookId,
      userId,
    });

  if (!notebook) {
    throw new ApiError(
      404,
      "Notebook not found"
    );
  }

  const note =
    await Note.create({
      ...noteData,
      userId,
    });

  return note;
};

const getNotesByNotebook =
async (
 notebookId,
 userId
)=>{

 const notebook =
  await Notebook.findOne({
   _id:notebookId,
   userId,
  });

 if(!notebook){
  throw new ApiError(
   404,
   "Notebook not found"
  );
 }

 return await Note.find({
  notebookId,
  userId,
 }).sort({
  isPinned:-1,
  createdAt:-1,
 });

};

const getNoteById = async (
  noteId,
  userId
) => {

  const note =
    await Note.findOne({
      _id: noteId,
      userId,
    });

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  return note;
};

const updateNote = async (
  noteId,
  updateData,
  userId
) => {

  const note =
    await Note.findOne({
      _id: noteId,
      userId,
    });

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  Object.assign(
    note,
    updateData
  );

  await note.save();

  return note;
};

const deleteNote = async (
  noteId,
  userId
) => {

  const note =
    await Note.findOne({
      _id: noteId,
      userId,
    });

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  await note.deleteOne();

};

const pinNote = async (
  noteId,
  userId
) => {

  const note =
    await Note.findOne({
      _id: noteId,
      userId,
    });

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  note.isPinned = true;

  await note.save();

  return note;
};

const unpinNote = async (
  noteId,
  userId
) => {

  const note =
    await Note.findOne({
      _id: noteId,
      userId,
    });

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  note.isPinned = false;

  await note.save();

  return note;
};

const searchNotes = async (
  query,
  userId
) => {

  return await Note.find({

    userId,

    $or: [

      {
        title: {
          $regex: query,
          $options: "i",
        },
      },

      {
        content: {
          $regex: query,
          $options: "i",
        },
      },

    ],

  }).sort({
    isPinned: -1,
    createdAt: -1,
  });

};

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