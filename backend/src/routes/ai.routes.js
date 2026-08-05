const express =
 require("express");

const router =
 express.Router();

const {
 protect
} = require(
 "../middlewares/auth.middleware"
);

const {

 summarizeNote,

 chatWithNote,
 
	getChatHistory,

} = require(
 "../controllers/ai.controller"
);

const {

 summarizeValidation,

 chatValidation,

} = require(
 "../validations/ai.validation"
);

router.post(
 "/summarize",

 protect,

 summarizeValidation,

 summarizeNote
);

router.post(
 "/chat",

 protect,

 chatValidation,

 chatWithNote
);

router.get(
 "/history/:noteId",
 protect,
 getChatHistory
);

module.exports = router;
