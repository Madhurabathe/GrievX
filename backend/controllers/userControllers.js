import catchAsyncErrors from '../middlewares/catchAsyncErrors.js'
import User from '../models/user.js'
import ErrorHandler from '../utils/errorHandler.js'
import sendToken from '../utils/sendToken.js';
import sendEmail from "../utils/sendEmail.js";
import {getResetPasswordTemplate} from "../utils/emailTemplate.js";
import crypto from "crypto";


// Register User => /api/v1/register
export const registerUser = catchAsyncErrors( async (req, res) =>{
    const {name, email, password, role, profilePic, avatar} = req.body;

    const userData = { name, email, password };
    if (role) userData.role = role;
    // allow optional avatar/profile picture (frontend sends `profilePic` as data URL)
    if (profilePic) userData.avatar = { url: profilePic };
    else if (avatar) userData.avatar = avatar;

    let user = await User.create(userData);

    sendToken(user, 201, res);
});



// Login User => /api/v1/login
export const loginUser = catchAsyncErrors( async(req, res, next) =>{
    const {email, password} = req.body;
    if(!email || !password){
        return next(new ErrorHandler("Please Enter email or password", 400));
    }

    const user = await User.findOne({email}).select("+password") // Because we have hide password to select in schema to prevent its disclosure
    if(!user){
        return next(new ErrorHandler("Please Enter email and Password", 401)) 
    }

    //Verify the password with User's password
    const isPasswordMatched = await user.comparePassword(password);

    if(!isPasswordMatched){
        return next(new ErrorHandler("Invalid Email or Password", 401));
    }

    sendToken(user, 201, res);

});


//Logout User => api/v1/logout
export const logoutUser = catchAsyncErrors( async (req, res) =>{
    res.cookie("token", null, {
        expires : new Date(Date.now()),
        httpOnly : true,
    });

    res.status(200).json({
        message: "User Logout"
    })
});



//Forgot Password => api/v1/password/forgot
export const forgotPassword = catchAsyncErrors( async(req, res, next) =>{
    
    //Find the user in database
    const user = await User.findOne({email : req.body?.email});
    if(!user){
        return next(new ErrorHandler(
            "User not found with this email",
            404
        ));
    }

    //Get reset password token
    const resetToken = user.getResetPasswordToken();
    await user.save();  //Now the 2 fields from the getResetPasswordToken are saved in the Database (I am loving this process man... I am visualizing this all)

    //Create reset password url
    const resetUrl = `${process.env.FRONTEND_URL}/api/v1/password/reset/${resetToken}`;
    
    //calling email template
    const message = getResetPasswordTemplate(user?.name, resetUrl);

    //Calling the SMTP
    try{
        await sendEmail({
            email : user.email,
            subject : "ShopIt password Recovery",
            message,
        });

        res.status(200).json({
            message : `Email sent to ${user.email}`
        })
    }
    catch(error){
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();
        return next(new ErrorHandler(
            error.message,
            500,
        ));
    }
}) 



//Reset Password => /api/v1/password/reset/:token
export const resetPassword = catchAsyncErrors( async(req, res, next)=>{
    //Hash the url token
    const resetPasswordToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");


    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire : {$gt : Date.now()},

    });

    if(!user){
        return next(new ErrorHandler(
            "Password reset token is invalid or expired",
            400
        ));
    }
    
    if(req.body?.password !==req.body?.confirmPassword){
        return next(new ErrorHandler(
            "Password and Confirm password does not match",
            400
        ));
    }

    //set the resetPasswordToken and resetPasswordExpires undefined 
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    //Set the password
    user.password = req.body.password;
    await user.save();

    sendToken(user, 200, res);
});



//Get current User profile => api/v1/me
export const getUserProfile = catchAsyncErrors(async(req, res) =>{
    const user = await User.findById(req?.user?._id);

    res.status(200).json({
        user,
        department: user?.department,
    });
});


//Update password
export const updateUserPassword = catchAsyncErrors(async(req, res, next)=>{
    const user = await User.findById(req?.user?._id).select('+password');

    const isPasswordMatched = await user.comparePassword(req.body?.oldPassword);

    if(!isPasswordMatched){
        return next(new ErrorHandler("Old password is incorrect", 400));
    }

    user.password = req?.body?.password;
    await user.save();

    res.status(200).json({
        success : true,
    })
    
})

// Get all users - Admin
export const getAllUsers = catchAsyncErrors(async(req, res) =>{
    const users = await User.find();
    res.status(200).json({ users });
});

// Update user - Admin
export const updateUser = catchAsyncErrors(async(req, res, next) =>{
    const { name, email, role } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { name, email, role }, { new: true, runValidators: true });
    if (!user) return next(new ErrorHandler('User not found', 404));
    res.status(200).json({ user });
});

// Delete user - Admin
export const deleteUser = catchAsyncErrors(async(req, res, next) =>{
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return next(new ErrorHandler('User not found', 404));
    res.status(200).json({ success: true });
});