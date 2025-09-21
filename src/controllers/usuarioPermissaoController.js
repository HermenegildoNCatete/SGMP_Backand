import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarUsuarioPerm = async(req, res)=>{
const {fk_usuario, fk_permissao} = req.body 
if(!fk_usuario || !fk_permissao)
return res.json({mensagem: " Campo obrigatorio"})

try {
    const response = await prisma.usuarioPermissao.create({
data:{
fk_usuario,
fk_permissao
}
    })
    res.json({mensagem: "Sucesso"})                                                                                                
} catch (error) {
    res.json({mensagem: "Erro do Servidor"})   
}
}

const pegarUsuarioPerm = async(req, res)=>{
try {
   const response = await prisma.usuarioPermissao.findMany({
   include:{ // serve para pegar o relacionamento existente entre as tabelas que estao relacionadas ou que vamos fazer a devida busca
   usuario:{
 select:{ // serve para selecionar os itens qie quero que mostre apenas 
   nome: true,
   email: true,
   dataNasc: true,
   id: true}
   },// true porque vai mostrar todas as informacoes dele
   permissao: true
   }
   })
   res.json(response) // response para mostrar simplesmente os dados madados                                                                                                  
} catch (error) {
   res.json({mensagem: "Erro do Servidor"})                                                                                                 
}
}

const pegarUmUsuaPerm = async(req, res)=>{
const {id} = req.params
try {
    const response = await prisma.usuarioPermissao.findFirst({
   where: {id}
    })
    res.json(response)                                                                                                
} catch (error) {
   res.json({mensagem: "Erro do Servidor"})                                                                               
}
}

 const atualizarUsuarioPerm = async(req, res)=>{
const {id}= req.params
const {fk_usuario, fk_permissao} = req.body
if(!fk_usuario || !fk_permissao)
return res.json({mensagem: "Campo obrigatorio"})
try {
     const response = await prisma.usuarioPermissao.update({
data:{
fk_usuario,
fk_permissao
}, where: {id}
     }) 
     res.json({mensagem: "Dados Atualizados com Sucesso", response: response}) // E necessario a mensagem para mostrar no frontAnd                                                                                             
} catch (error) {
      res.json({mensagem: "Erro do Servidor"})                                                                                              
}
 }

const apagarUsuarioPerm = async(req, res)=>{
const {id}= req.params
try {
    const response = await prisma.usuarioPermissao.delete({
where: {id}
    })
    res.json({mensagem: "User delete whith Sucess"}) // A informacao vai se mostrar para o usuario                                                                                            
} catch (error) {
    res.json({mensagem: "Error of Servidor"})                                                                                                
}
}

export {criarUsuarioPerm, pegarUsuarioPerm, pegarUmUsuaPerm, apagarUsuarioPerm, atualizarUsuarioPerm}