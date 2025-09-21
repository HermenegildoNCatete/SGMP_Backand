import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const can = (permissaos)=>{ //porque permissao
 return async(req, res, next)=>{
console.log(req.id)
try {
const user = await prisma.user.findUnique({
include:{ //porque usuarioPermissao
usuarioPermissoes:{
include:{
permissao: true //porque permissao
}
  }
  }
  ,
where: {id: req.id}
 })
 if(!user)
  return res.json({mensagem: "Usuario nao Autorizado"})
  
 const validPermissao = user.usuarioPermissoes
 .map(p=> p.permissao.nome)
.some(p=> permissaos.includes(p))
console.log(user)
  if(!validPermissao)
  return res.json({mensagem: "Usuario nao Autorizado"})
   next()                                                                                               
} catch (error) {
return res.json({mensagem: error.message})                                                                                                  
}
 }
}

export default can