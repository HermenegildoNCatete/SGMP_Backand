import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


const criarMotorista = async(req, res)=>{
const {disponibilidade, fk_funcionario} = req.body
console.log( req.body)
if(!disponibilidade|| !fk_funcionario)
return res.json({message: "Campo obritorio!"})
// o res e que permite mandar os dados no frontAnd
try {
const response = await prisma.motorista.create({
data:{
    disponibilidade,
    fk_funcionario
}
})
res.json({mensagem: "success"})                                                                                              
} catch (error) {
res.json({mensagem: "Error the Servidor"})                                                                                  
}
}

const pegarMotorista = async(req, res)=>{
try {
    const response = await prisma.motorista.findMany({
        include:{
            funcionario: true
        }
    }) 
    res.json(response)                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                           
}
} 

const pegarUmMotorista = async(req, res)=>{
const {id} = req.params
try {
    const response = await prisma.motorista.findFirst({
        include:{ 
            funcionario: true
        },
        where: {id}
    })
    res.json({response})                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                            
}
}

const atualizarMotorista = async(req, res)=>{
const {id} = req.params
const { disponibilidade} = req.body
try {
    const response = await prisma.motorista.update({
     data:{
        
        disponibilidade
      }, where: {id}
    })
    res.json({mensagem: "success"})                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                                                
}
}

const apagarMotorista = async(req, res)=>{
const {id} = req.params
try {
     const response = await prisma.motorista.delete({
     where: {id}
     })
     res.json({mensagem: "success"})                                                                                       
} catch (error) {
     res.json({mensagem: "error"})                                                                             
}
}

const relatorioMotorista = async(req, res)=>{
try {
    const response = await prisma.motorista.findMany()
    res.json(response)
} catch (error) {
    res.json(error)
}
}

    const searchMotorista = async(req, res)=>{
    const {dataMot} = req.body
    try {
       const response = await prisma.motorista.findMany({
        where:{
            funcionario: true
        }
       })
       res.json(response)
    } catch (error) {
        res.json({mensagem: error.message})
    }
    }
export {criarMotorista, pegarMotorista,
    pegarUmMotorista, atualizarMotorista,
    apagarMotorista,
    searchMotorista,
    relatorioMotorista}