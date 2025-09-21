import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const criarPermissao = async(req, res)=>{
const {nome} = req.body
if(!nome) return json({mensagem: "Preencha o Campo"})

try {
    const response = await prisma.permissao.create({
data:{
nome
}
    })
    res.json({mensagem: "Permission save whith Success", response: response})                                                                                           
} catch (error) {
    res.json({mensagem: error.message})                                                                                                
}
}

const pegarPermissao = async(req, res)=>{
try {
 const response = await prisma.permissao.findMany({
 include:{
   usuariopermissoes:{
    include: {usuario:{
       select:{
        nome: true,
        email: true,
        dataNasc: true,
        id: true
       }
    }}
   }
 }
 }) 
 res.json({response})                                                                                          
} catch (error) {
 res.json({mensagem: "Error of Servidor"})                                                                                 
}
}

const pegarUmaPermissao = async(req, res)=>{
const {id}= req.params 
try {
    const response = await prisma.permissao.findFirst({
 where: {id}
    })
    res.json(response)                                                                                                
} catch (error) {
    res.json({mensagem: "Error of servidor"})                                                                               
}
}

const atualizarPermissao = async(req, res)=>{
const {id}= req.params
const {nome} = req.body
if(!nome) return json({mensagem: "Preencha o Campo"})
try {
     const response = await prisma.permissao.update({
 data:{
 nome
 }, where: {id}
     })
     res.json({mensagem: "Dados atualizados com sucesso", response: response})                                                                                        
} catch (error) {
    res.json({mensagem: "Error of Servidor"})                                                                                                
}
}

const apagarPermissao = async(req, res)=>{
const {id} = req.body
try {
   const response = await prisma.permissao.delete({
  where: {id}
   }) 
   res.json({mensagem: "Dados eliminados com sucesso"})                                                                                                
} catch (error) {
     res.json({mensagem: "Erro do Servidor"})                                                                                               
}
}


export {criarPermissao, pegarPermissao, pegarUmaPermissao, atualizarPermissao, apagarPermissao}

//Para todos aqueles metodos que a necessidade de mostrar uma informacao da base de dado nao e necessario a mensagem  para o usuario 