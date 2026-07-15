const mongoose=require("mongoose");
const dotenv=require("dotenv");
dotenv.config();
const connectDB =async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("yayyyyyy connected to db");
    }catch(err){
        console.error(err,"nahh not connected to db bruhh");
        process.exit(1);
    }
}

module.exports=connectDB;
