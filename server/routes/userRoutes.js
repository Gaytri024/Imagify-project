import express from 'express'
import {registeruser, loginUser, userCredits, paymentRazorpay}
 from '../controller/userController.js'
import userAuth from '../middlewares/auth.js'


const userRouter = express.Router()

userRouter.post('/register',registeruser)
userRouter.post('/login',loginUser)
userRouter.get('/credits', userAuth, userCredits)
userRouter.post('/pay-razor', userAuth, paymentRazorpay)



export default userRouter;


// hit on the postman
//localhost:4000/api/user/register
//localhost:4000/api/user/login
//localhost:4000/api/user/credits
