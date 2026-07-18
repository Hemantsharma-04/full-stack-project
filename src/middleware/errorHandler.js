const errorHandler =(err,req,res,next)=>{
    let statusCode =res.statusCode ===200 ? 500 : res.statusCode


    if(err.name === "CastError" && err.kind==="ObjectId"){
        statusCode=404;
        message:"Resource not found"
    }

    if(err.name==="ValidationError"){
        statusCode=400
        message:Object.values(err.errors)
        .map((e)=> e.message)
        .join(", ");
    }
    if(err.code===11000){
        statusCode=400;
        message:"Duplaticate email entered"
    }
}

export default errorHandler;