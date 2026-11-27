import mongoose from "mongoose";

const connectDB = async ()=> {
  try{
    mongoose.connection.on('connected', ()=>{
      console.log("connected");
    })
    await mongoose.connect(`${process.env.MONGODB_URI}`);
    console.log("database connected");
    console.log("MongoDB Host:", mongoose.connection.host);
    console.log("Database Name:", mongoose.connection.name);
  }catch (error) {
    console.log(error.message);
  }

}

export default connectDB;