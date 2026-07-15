const ChatHistory =
 require("../models/chatHistory.model");

const saveChat = async ({
 userId,
 noteId,
 type,
 prompt,
 response,
}) => {

 return await ChatHistory.create({
   userId,
   noteId,
   type,
   prompt,
   response,
 });

};

const getChatsByNote =
 async(
   noteId,
   userId
 ) => {

  return await ChatHistory
   .find({
     noteId,
     userId,
   })
   .sort({
     createdAt:1,
   });

};

const deleteChatsByNote =
 async(noteId)=>{

  await ChatHistory
   .deleteMany({
     noteId,
   });

 };

module.exports = {

 saveChat,

 getChatsByNote,

 deleteChatsByNote,

};