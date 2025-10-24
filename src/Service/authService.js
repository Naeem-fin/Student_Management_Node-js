const user = require('../Models/user');
const otp = require('../Models/OTP');
const { op } = require("sequelize");
const {sendOTP,verifyOTP,OTPExpiryTime} = require('../utils/sendotp')

const authService = {
    register : async(userData)=> {
        try {
            const { name, phone, email } = userData;

            const existuser = await user.findOne({
                where:{
                    [op.or]:[
                        {phone:phone},
                        {email: email}
                    ]
                }
            });
            
            if(existuser)
            {
                return {success: false, message:"user is already registered"};
            }

            const newuser = await user.create({
                name,
                email,
                phone,
                role
            })

            const otpcode = sendOTP(phone);
            const otpExpiry = OTPExpiryTime(5);
            
            await otp.create({
                userId:newuser.userId,
                phone:newuser.phone,
                code:otpcode,
                expiresAt:otpExpiry,
                used:false
            })
            console.log(`otp for ${phone} is ${otpcode}`);
            return {success: true,data:{phone,name,role,email,otpcode}};
        } catch (error) {
            console.error("Register error:", error);
            return { success: false, message: "Registration failed", error: error.message };
        }
    },
   verification: async(userInfo) => {
    try {
        const {phone,otpcode}=userInfo;
        const existotp = await otp.findOne({
             where:{
                    [op.or]:[
                        {phone:phone},
                        {used:used}
                    ]
                }
        })

        if(existotp)
        {
            await existotp.destroy();
            return ""
        }

    } catch (error) {
        
    }
   },
    setPassword : async(userData)=>{

    },
    login : async(userData)=>{

    }
}
