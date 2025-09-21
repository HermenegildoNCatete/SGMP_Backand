import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarTarifa = async(req, res)=>{

const {  precoQuilgm, taxaAdcions} = req.body
if(  !precoQuilgm || !taxaAdcions)
return res.json("Prencha os Campos")

try {
const response = await prisma.tarifServico.create({
data:{
  precoQuilgm,
  taxaAdcions
 }
 })
 res.json({mensagem: "success", response: response})                                                                                           
} catch (error) {
 res.json({mensagem: "Error The Servidor "})                                                                                  
}
}
const pegarTarifas = async(req, res)=>{
try {
  const response = await prisma.tarifServico.findMany({
    include: {
    ordemColeta: true,
    pagamento: true
    }
  })
  res.json(response)                                                                                           
} catch (error) {
  res.json({mensagem: "Error the Servidor "})                                                                                 
}
}

const pegarUmaTarifa = async(req, res)=>{
const {id}= req.body
try {
   const response = await prisma.tarifServico.findFirst({
    include: {
      ordemColeta: true,
      pagamento: true
      },
      where: {id}
   })
   res.json(response)                                                                                          
} catch (error) {
   res.json({mensagem: "Error the Servidor"})                                                                                
}
}

const atualizarTarifa = async(req, res)=>{
const {id} = req.params
const {PrecoQuilgm, TaxaAdcions} = req.body
try {
  const response = await prisma.tarifServico.update({
  data:{
  PrecoQuilgm,
  TaxaAdcions
  },
  where: {id}
  }) 
  res.json({mensagem: " success"})                                                                                
} catch (error) {
  res.json({mensagem: "Error the Servidor"})                                                                                                  
}
}

const apagarTarifa = async(req, res)=>{
const {id} = req.params
try {
   const response = await prisma.tarifServico.delete({
   where: {id}
   })
   res.json({mensagem: " success"})                                                                                         
} catch (error) {
   res.json({mensagem: "Error the Servidor "})                                                                                                 
}
}

const relatorioTarifa = async(req, res)=>{
try {
  const response = await prisma.tarifServico.findMany({
   include:{
    ordemColeta: true,
    pagamento: true
   }
  })
  res.json(response)
} catch (error) {
  console.log(error)
}
}

export {relatorioTarifa, criarTarifa, pegarTarifas, pegarUmaTarifa, atualizarTarifa, apagarTarifa}