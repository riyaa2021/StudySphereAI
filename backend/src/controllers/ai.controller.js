const {asyncHandler} =
 require("../utils/asyncHandler");

const ApiResponse =
 require("../utils/ApiResponse");

const aiService =
 require("../services/ai.service");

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
module.exports = {

 summarizeNote,

 chatWithNote,

};