import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


const criarSecretario = async(req, res)=>{
const {fk_user, fk_funcionario, status } = req.body
console.log( req.body)
if(!fk_user|| !fk_funcionario)
return res.json({message: "Campo obritorio!"})
// o res e que permite mandar os dados no frontAnd
try {
const response = await prisma.secretario.create({
data:{
    fk_user,
    fk_funcionario,
    status 
}
})
res.json({mensagem: "success"})                                                                                              
} catch (error) {
res.json({mensagem: "Error the Servidor"})                                                                                  
}
}

const pegarSecretario = async(req, res)=>{
try {
    const response = await prisma.secretario.findMany({
        include:{
            user: true, 
            funcionario: true
        }
    }) 
    res.json(response)                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                           
}
} 

const pegarUmSecretario = async(req, res)=>{
const {id} = req.params
try {
    const response = await prisma.secretario.findFirst({
        include:{
            user: true, 
            funcionario: true
        },
        where: {id}
    })
    res.json({response})                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                            
}
}

const atualizarSecretario = async(req, res)=>{
const {id} = req.params
const {fk_funcionario, fk_user} = req.body
try {
    const response = await prisma.secretario.update({
     data:{
        fk_funcionario,
        fk_user
      }, where: {id}
    })
    res.json({mensagem: "success"})                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                                                
}
}

const apagarSecretario = async(req, res)=>{
const {id} = req.params
try {
     const response = await prisma.secretario.delete({
     where: {id}
     })
     res.json({mensagem: "success"})                                                                                       
} catch (error) {
     res.json({mensagem: "Error the Servidor"})                                                                             
}
}

const relatoriosecretario = async(req, res)=>{
try {
    const response = await prisma.secretario.findMany()
    res.json(response)
} catch (error) {
    res.json(error)
}
}

    const searchsecretario = async(req, res)=>{
    const {dataFun} = req.body
    try {
       const response = await prisma.secretario.findMany({
        where:{
            funcionario: true,
            user: true
        }
       })
       res.json(response)
    } catch (error) {
        res.json({mensagem: error.message})
    }
    }
export {criarSecretario, pegarSecretario,
    pegarUmSecretario, atualizarSecretario,
    apagarSecretario,
    searchsecretario,
    relatoriosecretario}