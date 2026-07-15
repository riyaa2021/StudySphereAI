const mongoose =
  require("mongoose");

const Note =
 require("./note.model");

const notebookSchema =
  new mongoose.Schema(
    {
      title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100,
      },

      description: {
        type: String,
        default: "",
      },

      color: {
        type: String,
        default: "#3B82F6",
      },

      userId: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",

        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

notebookSchema.pre(
 "deleteOne",
 { document:true },
 async function(next){

   await Note.deleteMany({
      notebookId:this._id
   });

   

 });

module.exports =
  mongoose.model(
    "Notebook",
    notebookSchema
  );