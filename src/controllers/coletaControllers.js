import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarColeta = async(req, res)=>{
const {client, enderecoColet, tipoResiduo, quantEstimada, fk_tarifa} = req.body
if(!client || !enderecoColet || !tipoResiduo || !quantEstimada || !fk_tarifa)
 return res.json({mensagem: "Prencha os Campos"})
  try {
    // para pegar o funcionario que esta a fazer a venda 
    const funcionario = await prisma.funcionario.findFirst({
      where:{
        secretario:{
          user:{
            id: req.userId
          }
        }
      }
    })
    // cadastrar com o id pego
    const response = await prisma.ordenColeta.create({
      data:{
        client,
        enderecoColet,
        tipoResiduo,
        quantEstimada,
        fk_funcionario: funcionario?.id,
        fk_tarifa
      }
    })
    // console.log(response)
  res.json({response: response, mensagem: "success"})                                                                                            
} catch (error) {
  console.log(error)
  res.json({mensagem: error.message})                                                                                              
}
}

const pegarColeta = async(req, res)=>{
try {
 const response = await prisma.ordenColeta.findMany({
  include:{
    funcionario: true,
    tarifServico: true
  }
 })                                                                                           
 res.json(response)
} catch (error) {
   res.json({mensagem: error.message})                                                                                                 
}
}

const pegarUmaColeta = async(req, res)=>{
const {id} = req.params
try {
   const response = await prisma.ordenColeta.findFirst({
    include:{
      funcionario: true,
      tarifServico: {
        include:{
          pagamento: true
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
const atualizarColeta = async(req, res)=>{
const {client, enderecoColet, tipoResiduo, quantEstimada} = req.body                                                                                                    
const {id} = req.params
try {
  const response = await prisma.ordenColeta.update({
  data:{
client,
enderecoColet,
tipoResiduo,
quantEstimada
  }, where: {id}
  }) 
  res.json({mensagem: "success"})                                                                                          
} catch (error) {
  console.log(error.message)
  res.json({mensagem: error.message})                                                
}
}

const apagarColeta = async(req, res)=>{
const {id} = req.params
try {
 await prisma.ordenColeta.delete({
 where: {id}
  })
  res.json({mensagem: "success"})                                                                                          
} catch (error) {
  res.json({mensagem: error.message})                                                 
}
}

 const RelatorioOrdemColetas = async(req, res)=>{

  const {dataFim, dataInicio} = req.body
  console.log(dataInicio, dataFim)
  const dataI = new Date(dataInicio)
  const dataF = new Date(dataFim)

  try {
    const response = await prisma.ordenColeta.findMany({
      include:{
        funcionario: true,
        tarifServico: {
          include:{
            pagamento: true
          }
        }
      },
      where:{
        dataHora: {
          lte: dataF,
          gte: dataI
        }
      }
    })

    res.json(response)
  } catch (error) {
    console.log(error)
  }
}
// metodo para pegar as datas a fim de encontrar 
const searchColeta = async(req, res)=>{
  const {dataFinal, dataInicial} = req.body
  const dateInicio = new Date(dataInicial)
  const dataF = new Date(dataFinal)
  dateInicio.setHours(1,0,0,0)
  dataF.setHours(23,50,0,0)
  
  try {
   const response = await prisma.ordenColeta.findMany({
    where:{
      dataHora: {
        gte: dateInicio,
       lte: dataF,
      }
    }
   })                                                                                           
   res.json(response)
  } catch (error) {
     res.json({mensagem: error.message})                                                                                                 
  }
  }

  
export {criarColeta, pegarColeta, pegarUmaColeta
  ,apagarColeta ,atualizarColeta,
  RelatorioOrdemColetas, searchColeta}