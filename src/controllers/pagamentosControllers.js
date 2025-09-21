import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarPagamentos = async(req, res)=>{
const {valorPago, metodoPagament, statusPagament, fk_tarifa} = req.body
if(!valorPago || !metodoPagament || !statusPagament || !fk_tarifa)
   return res.json({mensagem: "Prencha Os campos"})
try {
     const response = await prisma.pagamentos.create({
 data:{
  valorPago: parseFloat(valorPago),
  metodoPagament,
  statusPagament: statusPagament,
  fk_tarifa
  }
 })
 res.json({mensagem: 'success'})                                                                                               
} catch (error) {
 res.json({mensagem: error.message})                                                  
}
}

const pegarPagamentos = async(req, res)=>{
try {
const response = await prisma.pagamentos.findMany({
   include:{
      tarifaServico: true
   }
})
  res.json(response)                                                                                           
} catch (error) {
 res.json({mensagem: error.message})                                                                                                   
}
}

const pegarUmPagamento = async(req, res)=>{
const {id} = req.params
try {
   const response = await prisma.pagamentos.findFirst({
      include:{
         tarifaServico: true
      },
       where: {id}
   })
   res.json(response)                                                                                  
} catch (error) {
   res.json({mensagem: error.message})                                                                                                 
}
}

const atualizarPagamento = async(req, res)=>{
const {id} = req.params
const {valorPago, fk_tarifa, metodoPagament, statusPagament} = req.body
try {
   const response = await prisma.pagamentos.update({
 data:{
valorPago: Number(valorPago),
metodoPagament,
statusPagament,
fk_tarifa
 },where: {id}
   })
   res.json({mensagem: "success"})                                                                                                 
} catch (error) {
   res.json({mensagem: error.message})                                               
}
}

const search_pagamento_admin = async(req, res)=>{
  const {dataFinal, dataInicial} = req.body
  console.log(dataFinal, dataInicial)
  const dateInicioP = new Date(dataInicial)
  const dataFinalP = new Date(dataFinal)
  dateInicioP.setHours(0, 0, 0, 0); 
   dataFinalP.setHours(23, 59, 59, 999);
  try {
     const response = await prisma.pagamentos.findMany({
         include:{
            tarifaServico:{
               include:{
                  ordemColeta: true
               }
            }
         },
         where:{
            dataPagament: {
               gte: dateInicioP,
               lte: dataFinalP,
            }
         }
      })      
      console.log(response)                                                                                     

      res.json(response)
  } catch (error) {
     res.json({mensagem: error.message})                                                                                                 
  }
  }

const apagarPagamentos = async(req, res)=>{
const {id} = req.params
try {
    const response = await prisma.pagamentos.delete({
where: {id}
    })
    res.json({mensagem: "success"})                                                                                                
} catch (error) {
   res.json({mensagem: error.message})                                                                   
}
}

async function  relatorioPagamento(req, res) {
   const {dataInicio, dataFim} = req.body
   const dataIn = new Date(dataInicio)
   const dataFi = new Date(dataFim)

   dataIn.setHours(0, 0, 0, 0); 
   dataFi.setHours(23, 59, 59, 999);

   try {
     const response = await prisma.pagamentos.groupBy({
         by: ['fk_tarifa'],
         _sum: {
            valorPago: true,
          },
          where:{
               dataPagament:{
                  gte: dataIn,
                  lte: dataFi,
               },
          }
      }
   )
   const pagamentoId = response.map(v=> v.fk_tarifa)

   const resultado = await prisma.pagamentos.findMany({
      include:{
         tarifaServico: {
            include:{
               ordemColeta: true
            }
         }
      },
      where:{
         fk_tarifa:{
            in: pagamentoId,
         }
      }
   })

   res.json(resultado)
   } catch (error) {
      console.log(error)
   }
}

const searchPagamento = async(req, res)=>{
  const {dataInicio, dataFim} = req.body
  const dateInicioP = new Date(dataInicio)
  const dataFinalP = new Date(dataFim)
  dateInicioP.setHours(0, 0, 0, 0); 
   dataFinalP.setHours(23, 59, 59, 999);
  try {
     const response = await prisma.pagamentos.groupBy({
        by: ['statusPagament'],
        _sum:{
           valorPago: true
         },
        
         where:{
            dataPagament: {
               gte: dateInicioP,
               lte: dataFinalP,
            }
         }
      })                                                                                           
      console.log(response)
      res.json(response)
  } catch (error) {
     res.json({mensagem: error.message})                                                                                                 
  }
  }
export {criarPagamentos, pegarPagamentos,
   pegarUmPagamento, 
   atualizarPagamento,
   apagarPagamentos,
   relatorioPagamento, search_pagamento_admin,
   searchPagamento}