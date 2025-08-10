import express from 'express'
import { getAllContact, newContact,getContactById, updateContcatById, DeleteContactById,getSpecificContactById } from '../Controllers/Contact.js';
import { isAuthenticated } from '../Middleware/Auth.js';

const router = express.Router();

// new contact
//@api name :- creating contact
//@api method :- post
//@api endPoint :- /api/contact/new
router.post('/new',isAuthenticated,newContact)

// get contact
//@api name :- getting contact
//@api method :- get
//@api endPoint :- /api/contact/get
router.get('/get',getAllContact)

// get contact by id
//@api name :- getting contact by id 
//@api method :- get
//@api endPoint :- /api/contact/:id
router.get('/:id',getContactById)

// update contact by id
//@api name :- updating contact by id 
//@api method :- put
//@api endPoint :- /api/contact/:id
router.put('/:id',isAuthenticated,updateContcatById)

// delete contact by id
//@api name :- deleting contact by id 
//@api method :- delete
//@api endPoint :- /api/contact/:id
router.delete('/:id',isAuthenticated,DeleteContactById)

// get contact by specific id
//@api name :- get specific  contact by id 
//@api method :- get
//@api endPoint :- /api/contact/:id
router.get('/userid/:id',getSpecificContactById)


export default router;