import mongoose from "mongoose";

const contactSchema = mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    phoneNumber:{type:String,required:true},
    type:{type:String,required:true},
    CreatedAt:{type:Date,default:Date.now},
    user:{type:mongoose.Schema.Types.ObjectId}
})

export const contact = mongoose.model('contact',contactSchema)