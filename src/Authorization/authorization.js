import jwt from 'jsonwebtoken'
const jwtsecret = "qwertyuiopasdfghjkzxcvb[]wertyu"


const authorization = async(req, res, next)=>{
const {authorization} = req.headers
if(!authorization) return res.json({mensagem: "Unauthorization"})
const [,token] = authorization.split(" ") // 
if(!token)
return res.json({mensagem: "Unauthorization"})

try {
     jwt.verify(token, jwtsecret)
     const {id} = jwt.decode(token)
    req.userId = id // movimentos feitos no sistema requisicoes feitas 
    
    next()                                                                                              
} catch (error) {
     res.json({mensagem: "Unauthorization"})                                                                                               
}
}

export default authorization


//jsonwebtoken = 