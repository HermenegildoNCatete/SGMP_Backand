import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarveiculo = async(req, res)=>{
const{placVeiculo, modelo, capacidade, status, fk_funcionario} = req.body
if(!placVeiculo || !modelo || !capacidade || !status || !fk_funcionario)
return("Prencha os Campos!")

try {
   const response = await prisma.frotVeiculos.create({
data:{
placVeiculo,
modelo,
capacidade,
status,
fk_funcionario
}
   })
   res.json({mensagem: 'success'})                                                                                            
} catch (error) {
   res.json(error.message)                                                                                                 
}
}

const pegarVeiculos = async(req, res)=>{
try {
    const response = await prisma.frotVeiculos.findMany()
    res.json(response)                                                                                           
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                              
}
}

const pegarUmVeiculo = async(req, res)=>{
const {id} = req.params
try {
    const response = await prisma.frotVeiculos.findFirst({
 where: {id}
    })
    res.json(response)                                                                                               
} catch (error) {
    res.json({mensagem: "Error the Servidor"})                                                                               
}
}

const atualizarVeiculo = async(req, res)=>{
const {id} = req.params
const{placVeiculo, modelo, capacidade, status, fk_funcionario} = req.body
try {
     const response = await prisma.frotVeiculos.update({
data:{
placVeiculo,
modelo,
capacidade,
status,
fk_funcionario
}, where: {id}
     })
     res.json({mensagem: "Dados atualizados com Sucesso"})                                                                                              
} catch (error) {
     res.json({mensagem: "Error the Servidor"})                                             
}
}

const apagarVeiculo = async(req, res)=>{
const {id} = req.params
try {
   const response = await prisma.frotVeiculos.delete({
 where: {id}
   })
   res.json(response)                                                                                           
} catch (error) {
   res.json({mensagem: "Error the Servidor"})                                                                                
}

}
const relatorioFrotaVeiculo = async(req, res)=>{
   try {
      const response = await prisma.frotVeiculos.findMany({
       include:{
       funcionario: true
       }
      })
      res.json(response)
   } catch (error) {
      res.json(error)
   }
   }

export {criarveiculo, pegarUmVeiculo,
   pegarVeiculos, atualizarVeiculo,
   apagarVeiculo, relatorioFrotaVeiculo}