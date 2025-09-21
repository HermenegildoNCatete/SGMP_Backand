import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarRoleUsuario = async(req, res)=>{
const {fk_role, fk_usuario} = req.body
if(!fk_role || !fk_usuario) 
return res.json("Prencha o Campo")
try {
    const response = await prisma.roleUsuario.create({
data:{
fk_role,
fk_usuario
}
    })
    res.json({mensagem: 'success'})                                                                                                
} catch (error) {
    res.json({mensagem: "error"})                                                                                                
}
}

const pegarRoleUsuario = async(req, res)=>{
try {
    const response = await prisma.roleUsuario.findMany()
    res.json(response)                                                                                                
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                               
}
}

const pegarUmRoleUsuario = async(req, res)=>{
const {id} = req.params
try {
    const response = await prisma.roleUsuario.findFirst({
 where: {id}
    })
    res.json(response)                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                               
}
}

const atualizarRoleUsuario = async(req, res)=>{
const{id}=req.params
const {fk_role, fk_usuario} = req.body
try {
   const response = await prisma.roleUsuario.update({
  data:{
  fk_role,
  fk_usuario
  }, where: {id}
   })
   res.json({mensagem: "Dados atualizados com Sucesso"})                                                                                    
} catch (error) {
   res.json({mensagem: "Error the Servidor"})                                                                                                 
}
}

const apagarRoleUsuario = async(req, res)=>{
const {id}=req.params
 try {
    const response = await prisma.roleUsuario.delete({
       where: {id}
    })
    res.json({mensagem: "success"})                                                                                               
 } catch (error) {
    res.json({mensagem: "error"})                                                                                                 
 }
}
export {criarRoleUsuario, pegarRoleUsuario, pegarUmRoleUsuario, atualizarRoleUsuario, apagarRoleUsuario}