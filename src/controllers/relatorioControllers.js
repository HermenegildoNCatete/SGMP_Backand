import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarRelatorio = async(req, res)=>{
const {data, cliente, peso, taxaReclag, resumoOper} = req.body
if(!data || !cliente || !peso || !taxaReclag || !resumoOper)
 return("Prencha Os Campos")
    try {
   const response = await prisma.relatorio.create({
   data:{
   data,
   cliente,
   peso,
   taxaReclag,
   resumoOper,
   fk_funcionario: req.userId
   }
   })
   res.json({mensagem: "Sucesso"})                                                                                               
} catch (error) {
   res.json({mensagem: error.message
   })                                                                    
}
}

const pegarRelatorio = async(req, res)=>{
try {
   const response = await prisma.relatorio.findMany()
   res.json({mensagem: "Sucesso", response: response})                                                                                           
} catch (error) {
   res.json({mensagem: error.message})                                                                     
}
}

const pegarUmRelatorio = async(req, res)=>{
const {id} = req.body 
try {
    const response = await prisma.relatorio.findFirst({
    where: {id}
    })
    res.json({mensagem: "Sucesso"})                                                                                                
} catch (error) {
    res.json({mensagem: error.message})                                                                                                
}
}

const atualizarRelatorio = async(req, res)=>{
const {id} = req.params
const {data, cliente, peso, taxaReclag, resumoOper} = req.body
try {
    const response = await prisma.relatorio.update({
  data:{
   data,
   cliente,
   peso,
   taxaReclag,
   resumoOper,
   fk_funcionario: req.userId
  }, where: {id}
    })
    res.json({mensagem: "Dados atualizados com Sucesso"})                                                                                               
} catch (error) {
    res.json({mensagem: error.message})                                              
}
}

const apagarRelatorio = async(req, res)=>{
const {id} =req.params
try {
    await prisma.relatorio.delete({
    where: {id}
    })
    res.json({mensagem: "Dados Eliminados com Sucesso"})                                                                                        
} catch (error) {
    res.json({mensagem: error.message})                                                                                                
}
}

export {criarRelatorio, pegarRelatorio, pegarUmRelatorio, atualizarRelatorio, apagarRelatorio}