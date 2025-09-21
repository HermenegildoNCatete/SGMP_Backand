import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarRoteiro = async(req, res)=>{
const {nomeRoteiro, veiculo, listaEndereco, fk_frotVeiculos} = req.body
if(!nomeRoteiro || !veiculo || !listaEndereco || !fk_frotVeiculos)
    return res.json({message: "Campo obritorio!"})
try {
    const response = await prisma.roteirColet.create({
  data:{
  nomeRoteiro,
  veiculo,
  listaEndereco,
  fk_frotVeiculos
  }
    })
    res.json({response: 'success'})                                                                                                
} catch (error) {
    res.json({mensagem: error.message})                                                                    
}
}
const pegarRoteiro = async(req, res)=>{
try {
    const response=await prisma.roteirColet.findMany({
      include: {
        frotVeiculos: true
      }
    })
    res.json({mensagem: "Sucesso", response, response})                                                                                                
} catch (error) {
    res.json({mensagem: error.message})                                                                                                
}
}

const pegarUmAgente = async(req, res)=>{
const {id} = req.params
try {
     await prisma.roteirColet.findFirst({
 where: {id}
     })
     res.json({mensagem: "Sucesso"})                                                                                              
} catch (error) {
     res.json({mensagem: error.message})                                                           
}
}

const atualizarRoteiro = async(req, res)=>{
const {id} = req.params
const {nomeRoteiro, veiculo, funcionario, listaEndereco, data, fk_frotVeiculos} = req.body
try {
   const response = await prisma.roteirColet.update({
 data:{
  nomeRoteiro,
  veiculo,
  funcionario,
  listaEndereco,
  data,
  fk_frotVeiculos
 }, where: {id}
   })
   res.json({mensagem: "Dados atualizados com Sucesso"})                                                                                          
} catch (error) {
   res.json({mensagem: error.message})                                              
} 
}

const apagarRoteiro = async(req, res)=>{
const {id} = req.params
try {
   await prisma.roteirColet.delete({
   where: {id}
   })
   res.json({mensagem: "Dados eliminados com Sucesso"})                                                                                          
} catch (error) {
   res.json({mensagem: error.message})                                                
}
}

const relatorioRoteiroColeta = async(req, res)=>{
try {
  const response = await prisma.roteirColet.findMany({
  include:{
    frotVeiculos: true
  }
  })
  res.json(response) 
} catch (error) {
    res.json(error)
}
}

export {criarRoteiro, pegarRoteiro,
  pegarUmAgente, atualizarRoteiro,
  apagarRoteiro, relatorioRoteiroColeta}