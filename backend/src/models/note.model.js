const mongoose = require("mongoose");

const ChatHistory =
 require(
  "./chatHistory.model"
 );

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    content: {
      type: String,
      required: true,
    },

    notebookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Notebook",
      required: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    tags: {
      type: [String],
      default: [],
    },

    isPinned: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

noteSchema.index({
  userId: 1,
});

noteSchema.index({
  notebookId: 1,
});

noteSchema.pre(
 "deleteOne",
 { document:true },
 async function(next){
  await ChatHistory
 .deleteMany({
   noteId:this._id
 });
});

module.exports = mongoose.model(
  "Note",
  noteSchema
);