import mongoose from "mongoose";

const connectDB = async ()=> {
  try{
    mongoose.connection.on('connected', ()=>{
      console.log("connected");
    })
    await mongoose.connect(`${process.env.MONGODB_URI}/car-rental`);
    console.log("database connected");
  }catch (error) {
    console.log(error.message);
  }
}

export default connectDB;