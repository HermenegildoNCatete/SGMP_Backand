import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarRoler = async(req, res)=>{
const {nome} = req.body
console.log(nome)
if(!nome) return("Prencha o Campo")
try {
    const response = await prisma.role.create({
        data:{
        nome
        }
    })
    res.json({mensagem: 'success'})                                                                                                
} catch (error) {

    res.json({mensagem: error.message}) 
    console.log(error.message)                                                                                               
}
}

const pegarRole = async(req, res)=>{
try {
    const response = await prisma.role.findMany()
    res.json(response)                                                                                                
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                               
}
}

const pegarUmRole = async(req, res)=>{
const {id} = req.params
try {
    const response = await prisma.role.findFirst({
 where: {id}
    })
    res.json(response)                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                               
}
}

const atualizarRoler = async(req, res)=>{
const{id}=req.params
const {nome} = req.body
try {
   const response = await prisma.role.update({
  data:{
 nome
  }, where: {id}
   })
   res.json({mensagem: "Dados atualizados com Sucesso"})                                                                                    
} catch (error) {
   res.json({mensagem: "Error the Servidor"})                                                                                                 
}
}

const apagarRole = async(req, res)=>{
const {id}=req.params
 try {
    const response = await prisma.role.delete({
  where: {id}
    })
    res.json({mensagem: "success"})                                                                                               
 } catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                                                 
 }
}
export {criarRoler, pegarRole, pegarUmRole, atualizarRoler, apagarRole}