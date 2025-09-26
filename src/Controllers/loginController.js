let userLogin = (req,res) =>{
    res.send("User logged in")
}

let userSign = (req,res)=>{
    res.send("user signed in")
}


module.exports = {userLogin , userSign}