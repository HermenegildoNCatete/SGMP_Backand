import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarDestino = async(req, res)=>{
   
const {nomeLocal,  tipoResiduo, qt, fk_motorista} = req.body
if(!nomeLocal || !qt || !fk_motorista)
    
    return res.json({mensagem: "Prencha os Campos"})
    
    const motorista = await prisma.motorista.findFirst({
     where:{
        id: fk_motorista
     }
    })
    if(motorista.disponibilidade === "Não disponivel" || motorista.disponibilidade === "Em curso")
        return res.json(
    {mensagem: `O motorista não pode levar a mercadoria porque esta ${motorista.disponibilidade}`, type: "aviso"}
        )

    try {
   const response = await prisma.localDestino.create({
  data:{
  nomeLocal,
  qt: Number(qt),
  tipoResiduo,
  fk_motorista
  }
   })

   res.json({mensagem: "success"})                                                                                              
} catch (error) {
   res.json({mensagem: error.message})                                                                                                 
}
}

const pegarDestino = async(req, res)=>{
try {
     const response = await prisma.localDestino.findMany({
        include: {
            motorista: true
        }
     })
     res.json(response)                                                                                               
} catch (error) {
     res.json({mensagem: error.message})                                                                                               
}
}

const pegarUmDestino = async(req, res)=>{
    const {id} = req.params 
try {
    const response = await prisma.localDestino.findFirst({
        include:{
         motorista: {
            include:{
                funcionario: true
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

const atualizarDestino = async(req, res)=>{
const {nomeLocal, tipoResiduo, qt, fk_motorista} = req.body
const {id} = req.params
try {
    const response = await prisma.localDestino.update({
     data:{
     nomeLocal,
     tipoResiduo,
     qt,
     fk_motorista
     }, where: {id}
    })
    res.json({mensagem: "success"})                                                                                                
} catch (error) {
    res.json({mensagem: error.message})                                                                                                
}
}

const apagarDestino = async(req, res)=>{
const {id} = req.params
console.log(id)
try {
    const response = await prisma.localDestino.delete({
  where: {id}
    })
    res.json({mensagem: "success"})                                                                                     
} catch (error) {
    res.json({mensagem: error.message})                                                                                                
}
}
const relatorioDestino =async(req, res)=>{
try {
    const response = await prisma.localDestino.findMany({
     include:{
        motorista: true
     }
    })
    res.json(response)
} catch (error) {
    console.log(error)
}
}

// metodo para pegar o funcionario que cadastro 
const searchDestino = async(req, res)=>{
  const {fk_motorista} = req.body
  try {
   const response = await prisma.localDestino.findMany({
     include:{
        motorista: true
     },
     where: {fk_motorista}
   })                                                                                           
   res.json(response)
  } catch (error) {
     res.json({mensagem: error.message})                                                                                                 
  }
  }
export {criarDestino, pegarDestino,
    pegarUmDestino, atualizarDestino,
    apagarDestino, relatorioDestino, searchDestino}