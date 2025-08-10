import { contact } from "../Models/Contact.js";

// get contact
export const getAllContact = async (req,res) =>{
    const userContact = await contact.find();
    if(!userContact) return res.json({message:"No contact exist",success:true})
    res.json({message:"All contact fetched",userContact,success:true})

}


// get contact by id
export const getContactById = async (req,res) =>{
    const id = req.params.id
    const userContact = await contact.findById(id);
    if(!userContact) return res.json({message:"No contact found",success:false})
    res.json({message:"Contcat fetched",userContact,success:true})
}

//create new contact
export const newContact = async (req,res)=>{
    const {name,email,phoneNumber,type}=req.body
    console.log(req.user)
    if(name == ""|| email==""||phoneNumber==""||type=="") return res.json({message:"All feilds are required",success:true})
    let saveContact = await contact.create({
        name,email,phoneNumber,type,user:req.user
    })

    res.json({message:"Contact saved successfully",success:true})
    // mentioning status code eg: 404: not found, 201: created, 200: ok , seach status code and know more about it
    // res.status(201).json({message:"Contact saved successfully",success:true})
}

//update contact by id
export const updateContcatById = async (req,res)=>{
    const {name,email,phoneNumber,type}=req.body
    const id = req.params.id
    const updateContact = await contact.findByIdAndUpdate(id,{name,email,phoneNumber,type},{new:true})
    if(!updateContact) return res.json({message:"Contact not found",success:false})
    res.json({message:"Contact found",updateContact,success:true})
}

//delete contact by id
export const DeleteContactById = async (req,res)=>{
    // const {name,email,phoneNumber,type}=req.body
    const id = req.params.id
    const updateContact = await contact.findByIdAndDelete(id)
    if(!updateContact) return res.json({message:"Contact not found",success:false})
    res.json({message:"Contact deleted successfully",success:true})
}

//get contact by id
export const getSpecificContactById = async (req,res)=>{
    const id = req.params.id
    const updateContact = await contact.find({_id:id})
    if(!updateContact) return res.json({message:"Contact not found",success:false})
    res.json({message:"user specific contact fetched Contact Fetched",updateContact,success:true})
}
