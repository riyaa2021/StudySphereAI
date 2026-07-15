const User = require("../models/user.model");
const generateToken = require("../utils/generateToken");
const ApiError = require("../utils/apiError");

const registerUser = async(name, email, password)=>{
    const existingUser = await User.findOne({email});
    if(existingUser){
        throw new ApiError(400, "User already exists");
    }

    const user = await User.create({name, email, password});

    const token = generateToken(user._id);
    user.password = undefined;
    return {user, token};
}

const loginUser= async(email,password)=>{
    const user = await User.findOne({email}).select("+password");
    if(!user){
        throw new ApiError(401, "Invalid email or password");
    }
    const isPasswordCorrect= await user.comparePassword(password);
    if(!isPasswordCorrect){
        throw new ApiError(401, "Invalid email or password");
    }

    const token = generateToken(user._id);
    user.password = undefined;
    return {user, token};
}

const getCurrentUser =
async(userId)=>{

 return await User.findById(
  userId
 );

};

module.exports = {
    registerUser,
    loginUser,
    getCurrentUser
}