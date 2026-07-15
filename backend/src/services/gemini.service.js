const { GoogleGenAI } =
 require("@google/genai");
const ApiError= require("../utils/ApiError");

const ai =
 new GoogleGenAI({
   apiKey:
    process.env.GEMINI_API_KEY,
 });

console.log(
 "Gemini Key Exists:",
 !!process.env.GEMINI_API_KEY
);

console.log(
 "Gemini Key Length:",
 process.env.GEMINI_API_KEY?.length
);

const generateContent =
async(prompt)=>{

 try{

  const response =
   await ai.models.generateContent({
    model:
      "gemini-2.5-flash",
    contents: prompt,
   });

  return response.text;

 }catch(error){

 console.error(
   "Gemini Error:",
   error
 );

 throw new ApiError(
   500,
   "AI service unavailable"
 );

}

};



module.exports = {
 generateContent,
};