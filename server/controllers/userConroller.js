
import User from "../models/User.js"
import bcrypt from "bcrypt"
import Jwt from "jsonwebtoken"

//Generata jwt token
const generateToken = (userId) => {
  const payload = userId;
  return Jwt.sign(payload. process.env.JWT_SECRET_KEY)
}

export const registerUser = async (req, res)=>{
  try {
    const {name, email, password} = req.body;

    if(!name || !email || !password ) {
      return res.json({success: false, message: "Fill all the fields"})
    }

    if(password.length < 8){
      return res.json({success: false, message: "please provide more than 8 characters for password"})
    }

    const userExist = await User.findOne({email});

    if(userExist){
      return res.json({success: false, message: "user already exists"})
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({name, email, password: hashPassword})

    const token = generateToken(user._id.toString())

    res.json({success: true, token})



  }catch (error) {
    console.log(error.message)
    res.json({success:false, message: "error.message"})
  }
}