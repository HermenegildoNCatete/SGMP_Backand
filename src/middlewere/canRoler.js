  import { PrismaClient } from "@prisma/client";
  const prisma = new PrismaClient();

  const canRoler = (permissaoRoler)=>{
  return async(req, res, next)=>{


  try {
    
    const user = await prisma.user.findUnique({
  include:{ //tabelas que estao relacionadas com esta tabele role 
  roleUsuario:{
    include:{
      role: true
    }
  }
  }, where: {id: req.userId}
    })
      if(!user)
        return res,json({mensagem: "Role nao authorizado"})
    
      const validaRoler = user.roleUsuario
      .map((r) => r.role.nome) //percorrre os nomes das roles
      .some(r=>permissaoRoler.includes(r)) // se pelomenos um dele esta incluido 
    if(!validaRoler)
      return res.json({mensagem: "Role nao authorizado"})
    next()
  
  } catch (error) {
      return res.json({mensagem: error.message})                                                                                                
  }
  }
  }

  export default canRoler