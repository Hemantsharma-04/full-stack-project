import jwt from 'jsonwebtoken'
import User from '../model/User.model.js'

const protect=async(req,res,next)=>{
    let token;

    if(req.headers.Authorization?.startsWish("Bearer")){
        try{
            token=req.headers.Authorization.split(" ")[1];

            const decode=jwt.verify(token,process.env.JWT_SECRET_KEY)

            req.user=await User.findById(decode.id).select
            ("-password")

            if(!req.user){
                res.status(400).json({
                    message:"Invalid Token"

                })
            }
            next()
        } 
        catch(err){
            return res.json({
                message:"Not Authorized token Failed"
            })

        }
    }
    else{
        return res.json({
            message:"Not Authorised no token"
        })
    }

}
export default protect