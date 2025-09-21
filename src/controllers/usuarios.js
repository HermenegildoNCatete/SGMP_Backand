import {PrismaClient} from "@prisma/client"
import bycript from 'bcrypt'
import jwt from 'jsonwebtoken'
const prisma = new PrismaClient
const jwtsecret = "qwertyuiopasdfghjkzxcvb[]wertyu"

const criarUsuario = async(req, res)=>{
const {nome, dataNasc, email, passaword} = req.body
if(!nome|| !dataNasc || !email || !passaword) // para todas as tabelas 
    return res.json({mensagem: "Todos os Campos Obrigatorio"})
try {
    
    const novaSenha = await bycript.hash(passaword, 10)
    const response = await prisma.user.create({
data:{
nome,
dataNasc,
email,
passaword: novaSenha 
}
})
res.json({mensagem: "Sucesso", responsse: response})                                                                                                
} catch (error) {
res.json({mensagem: error.message})                                                                                                  
}
}

const getUsuario = async(req, res)=>{
try {
    const response = await prisma.user.findMany({
       
        include: {
       roleUsuario:{
      include:{
       role: true
      }
       }
        },
    })  
   res.json({response})                                                                                              
} catch (error) {
   res.json({mensagem: error.message})                                                                                                 
}
}

const atualizarUsuario = async(req, res)=>{
const {id} = req.params
const {nome, dataNasc, email, passaword} = req.body
try {
    await prisma.user.update({
data:{
nome,
dataNasc,
email,
passaword
},
where: {id}  
    })
   res.json({mensagem: "Dados de Usuario atualizados com Sucesso"})                                                                                               
} catch (error) {
   res.json({mensagem: error.message})                                                                                                 
}
}

const deleteUsuario = async(req, res)=>{
    const {id} = req.params
    try {
       await prisma.user.delete({
where: {id}
       }) 
       res.json({mensagem: "Usuario eliminado com Sucesso"})                                                                                            
    } catch (error) {
        res.json({mensagem: error.message})                                                                                            
    }
}

const pegarUmUsuario = async(req, res)=>{
const {id} = req.params
try {
     const response = await prisma.user.findFirst({
        include:{
            roleUsuario:{
                include:{
                    role: true
                }
            }
        },
        where: {id}
     })
     res.json(response)                                                                                               
} catch (error) {
     res.json({mensagem: error.message})                                                                             
}
} 

const logar = async(req, res)=>{
const {email, passaword}=req.body
if(!email || !passaword)
    return res.json("Email ou Palavra Passe invalido")
try {
    const user = await prisma.user.findUnique({
        include: {
            roleUsuario: {
                include: {
                    role: true
                }
            }
        },
     where: {email}
    })
    if(!user)
        return res.json("Email ou Palavra Passe invalido")
    const verify = await bycript.compare(passaword, user.passaword)
    if(!verify)
        return res.json("Email ou Palavra Passe invalido")

    // const [password_, ...newUser] = user
    const token = jwt.sign({id: user.id}, jwtsecret, {expiresIn: "2d"})
    res.json({user: user, token: token})
} catch (error) {
    res.json({mensagem: error.message})
}
}

const usuarioLogado = async(req, res) =>{
try {
    const user = await prisma.user.findFirst({
        include:{
            funcionario: true // incluir os dados do funcionario 
        },
        where: {id: req.userId}
    })
    return res.json(user)
} catch (error) {
    res.json(error)
}
}

const searchUser = async(req, res) =>{
    const {email} = req.body
    try {
        const user = await prisma.user.findFirst({
            include:{
                roleUsuario:{
                    include:{
                        role: true
                    }
                }
            },
            where: {email}
        })
        return res.json(user)
    } catch (error) {
        res.json(error)
    }
    }

export {criarUsuario, getUsuario,
    atualizarUsuario, deleteUsuario,
    pegarUmUsuario, logar, usuarioLogado, searchUser}