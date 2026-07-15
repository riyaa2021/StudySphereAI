const express = require("express");

const router = express.Router();

const { protect } = require("../middlewares/auth.middleware");

const {
  getCurrentUser,
} = require("../controllers/auth.controller");

const {
  register,
  login,
} = require("../controllers/auth.controller");

const {
  registerValidation,
  loginValidation,
} = require("../validations/auth.validation");

router.post(
  "/register",
  registerValidation,
  register
);

router.post(
  "/login",
  loginValidation,
  login
);

router.get(
 "/me",
 protect,
 getCurrentUser
);

module.exports = router;