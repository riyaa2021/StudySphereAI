const mongoose =
 require("mongoose");

const chatHistorySchema =
 new mongoose.Schema(
 {
   userId:{
     type:
      mongoose.Schema.Types.ObjectId,

     ref:"User",

     required:true,
   },

   noteId:{
     type:
      mongoose.Schema.Types.ObjectId,

     ref:"Note",

     required:true,
   },
   type:{
    type:String,

    enum:[
    "summary",
    "chat"
    ],

    required:true,
  },

   prompt:{
     type:String,
     required:true,
   },

   response:{
     type:String,
     required:true,
   },
 },
 {
   timestamps:true,
 }
);
chatHistorySchema.index({
   noteId:1
});
chatHistorySchema.index({
   userId:1
});

module.exports = mongoose.model(
  "ChatHistory",
  chatHistorySchema

);