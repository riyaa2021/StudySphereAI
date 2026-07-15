const {asyncHandler} = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const { registerUser, loginUser } = require("../services/auth.service");

const register = asyncHandler(async (req, res) => {
    const {name, email, password}=req.body;
    const {user, token}= await registerUser(name, email, password);
    res.status(201).json(new ApiResponse(201, "User registered successfully", {user, token}));
})

const login = asyncHandler(async(req,res)=>{
    const {email, password}=req.body;
    const {user, token }= await loginUser(email, password);
    res.status(200).json(new ApiResponse(200, "User logged in successfully", {user, token}));
})

const getCurrentUser =
asyncHandler(
 async(req,res)=>{

  res.status(200).json(
   new ApiResponse(
    200,
    "Current user fetched",
    req.user
   )
  );

 }
);

module.exports = {
    register,
    login,
    getCurrentUser
}       


