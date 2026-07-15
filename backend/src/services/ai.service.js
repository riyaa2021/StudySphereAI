const Note =
 require("../models/note.model");

const geminiService =
 require("./gemini.service");

const chatHistoryService =
 require("./chatHistory.service");

const ApiError =
 require("../utils/ApiError");

 const getOwnedNote =
 async(noteId,userId)=>{

   const note =
    await Note.findOne({
      _id:noteId,
      userId
    });

   if(!note){
     throw new ApiError(
       404,
       "Note not found"
     );
   }

   return note;

};

const generateNoteResponse =
 async(
   noteContent,
   instruction
 )=>{const prompt = `
You are helping a student.

Use the note below
to answer the instruction.

Note Content:

${noteContent}

Instruction:

${instruction}
`;
return await geminiService
 .generateContent(prompt);
 };

const summarizeNote =
 async(noteId,userId)=>{

  const note =
   await getOwnedNote(
    noteId,
    userId
   );

  const response =
   await generateNoteResponse(
    note.content,
    `
    Summarize this note.

    Provide:

    1. Short Summary

    2. Detailed Summary
   `);
await chatHistoryService
 .saveChat({

   userId,

   noteId,
   
   type:"summary",

   prompt:
    "Summarize this note",

   response,

 });
 return response;
};

const chatWithNote =
 async(
   noteId,
   question,
   userId
 )=>{const note =
 await getOwnedNote(
   noteId,
   userId
 );
 const response =
 await generateNoteResponse(
   note.content,
   question
 );
 await chatHistoryService
 .saveChat({

   userId,

   noteId,

   type:"chat",

   prompt:question,

   response,

 });
 return response;

};

module.exports = {
 summarizeNote,
 chatWithNote,
};