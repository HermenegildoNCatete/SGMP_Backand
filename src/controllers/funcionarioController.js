import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


const criarFuncion = async(req, res)=>{
const {nome, turno, contacto, status} = req.body
console.log( req.body)
if(!nome || !turno || !contacto || !status )
return res.json({message: "Campo obritorio!"})
// o res e que permite mandar os dados no frontAnd
try {
const response = await prisma.funcionario.create({
data:{
nome,
turno,
contacto,
status
}
})
res.json({mensagem: "success"})                                                                                              
} catch (error) {
res.json({mensagem: "Error the Servidor"})                                                                                  
}
}

const pegarFuncion = async(req, res)=>{
try {
    const response = await prisma.funcionario.findMany({
        include:{
            motorista: true, 
            ordemColeta: true,
            secretario: true
        }
    }) 
    res.json(response)                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                           
}
} 

const pegarUmFuncion = async(req, res)=>{
const {id} = req.params
try {
    const response = await prisma.funcionario.findFirst({
        include:{
            motorista: true, 
            ordemColeta: true,
            secretario: true
        },
        where: {id}
    })
    res.json(response)                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                            
}
}

const atualizarFuncion = async(req, res)=>{
const {id} = req.params
const {nome, funcao, turno, contacto, status} = req.body
try {
    const response = await prisma.funcionario.update({
     data:{
     nome,
     turno,
     contacto,
     status
      }, where: {id}
    })
    res.json({mensagem: "success"})                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                                                
}
}

const apagarFuncion = async(req, res)=>{
const {id} = req.params
try {
     const response = await prisma.funcionario.delete({
     where: {id}
     })
     res.json({mensagem: "success"})                                                                                       
} catch (error) {
     res.json({mensagem: "Error the Servidor"})                                                                             
}
}

const relatorioFuncionario = async(req, res)=>{
try {
    const response = await prisma.funcionario.findMany()
    res.json(response)
} catch (error) {
    res.json(error)
}
}

    const searchFuncionario = async(req, res)=>{
    const {nomeFuncionario} = req.body
  
    try {
       const response = await prisma.funcionario.findMany({
        where:{
            OR:[
                {
                    nome:{
                        contains: nomeFuncionario
                    }
                },
                {
                    nome:{
                        startsWith: nomeFuncionario
                    }
                },
                {
                    nome:{
                        endsWith: nomeFuncionario
                    }
                }
            ]
        }
       })
       res.json(response)
    } catch (error) {
        console.log(error.message)
        res.json({mensagem: error.message})
    }
    }
export {criarFuncion, pegarFuncion,
    pegarUmFuncion, atualizarFuncion,
    apagarFuncion,
    searchFuncionario,
    relatorioFuncionario}