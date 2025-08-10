import express from 'express'
import { userController,loginController } from '../Controllers/User.js';

const router = express.Router();

// user register
//@api name :- user Register
//@api method :- post
//@api endPoint :- /api/user/register
// app.post("/api/user/register", userController);
router.post('/register',userController)


// user register
//@api name :- user login
//@api method :- post
//@api endPoint :- /api/user/login
router.post('/login',loginController)



export default router