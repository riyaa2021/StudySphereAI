const {asyncHandler} =
 require("../utils/asyncHandler");

const ApiResponse =
 require("../utils/ApiResponse");

const aiService =
 require("../services/ai.service");

const chatHistoryService =
 require("../services/chatHistory.service");

const summarizeNote =
 asyncHandler(
  async(req,res)=>{

   const summary =
    await aiService
     .summarizeNote(
      req.body.noteId,
      req.user._id
     );

   res.status(200).json(
    new ApiResponse(
      200,
      "Summary generated successfully",
      summary
    )
   );

  }
 );

const chatWithNote =
 asyncHandler(
  async(req,res)=>{

   const response =
    await aiService
     .chatWithNote(
      req.body.noteId,
      req.body.question,
      req.user._id
     );

   res.status(200).json(
    new ApiResponse(
      200,
      "Response generated successfully",
      response
    )
   );

  }
 );

const getChatHistory =
 asyncHandler(
  async(req,res)=>{

   const chats =
    await chatHistoryService
     .getChatsByNote(
      req.params.noteId,
      req.user._id
     );

   res.status(200).json(
    new ApiResponse(
     200,
     "Chat history fetched",
     chats
    )
   );

  }
 );
module.exports = {

 summarizeNote,

 chatWithNote,

  getChatHistory,

};