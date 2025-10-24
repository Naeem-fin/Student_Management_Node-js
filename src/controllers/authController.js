const user=require('../Models/user');

const auth = require('../Service/authService');

exports.registerUser = async(req,res) => {
    try {
        const {name,email,phone} = req.body || {} ;

        if(!name || ! email || !phone)
        {
            return res.status(400).json({
                response_code : 0 ,
                message:"Give all information!!",
            })
        }

        const result = await auth.registerUser(name,email,phone);
        if(!result.success)
        {
            return res.status(400).json({
                response_code:0,
                message:result.message
            });
        }

        return res.status(400).json({
            response_code:1,
            message:result.message,
            data : result.data
        });
    } catch (error) {
        res.json({ Response_code: -1, message: error.message});
    }
}