"use server";

import { connect } from "@/app/lib/dataConnect";
import bcrypt from 'bcryptjs';
export const postUser = async (payload) => {
    const name = payload.get("name");
    const email = payload.get("email")?.toLowerCase().trim();
    const phone = payload.get("phone");
    const password = payload.get("password");



  //1 check user or not

  const isExit = await connect("users").findOne({email});
  if (isExit) {
    return { success: false ,
        message:"user Already Exit"
    };
  }
  //2 create a new user
const hasPassword= await bcrypt.hash(password, 12);

  const newUser = {
      name,
      email,
      phone,
      password: hasPassword,
      role: "user",
      createdAt: new Date(),
    };
console.log(newUser)
  //3 send user to database
const result = await connect('users').insertOne(newUser);
if(result.acknowledged){
    return { success: true ,
        message:`user created with ${result.insertedId.toString()}`
    };
}
  
};
