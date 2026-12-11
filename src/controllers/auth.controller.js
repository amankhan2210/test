

async function register(req, res) {
    try {
        const { email,username,password } = req.body
        if (!email || typeof email !== "string") return res.status(400).json({success: false,message: "Valid email is required"})
        if (!username || typeof username !== "string") return res.status(400).json({success: false,message: "Valid username is required"})
        if (!password || typeof password !== "string") return res.status(400).json({success: false,message: "Valid password is required"})     

        return res.status(200).json({success: true,message: "successfully Updated",data: {email,username,password}})
    }
    catch (error) {
        console.error("OTP Error:", error)
        return res.status(500).json({success: false,message: "Something went wrong"})           
    }
}


module.exports = {
    register,
}
