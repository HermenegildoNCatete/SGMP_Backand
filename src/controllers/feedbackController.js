import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarFeedback = async(req, res) =>{
const {sendId, receiveId, mensagem} = req.body

if(!sendId || !receiveId || !mensagem )
return res.json({mensagem: "Campo Obrigatório"})

try {
   const response = await prisma.feedback.create({
 data:{
   sendId,
  receiveId,
  mensagem,
 }
   })

   res.json(response)                                                                                           
} catch (error) {
   res.json({mensagem: "Error the Servidor"})                                                                                        
}
}

const pegarUmFeedback = async(req, res)=>{
   const {id} = req.params
   try {
   const response = await prisma.feedback.findFirst({
      include:{
         receiver: true,
         sender:true
      },
   where: {id}
   })
     res.json(response)                                                                                                 
   } catch (error) {
     res.json({mensagem: "Erro do Servidor"})                                                                                  
   }
   }

const pegarFeedback = async(req, res)=>{
try {
  const response = await prisma.feedback.findMany()
  res.json(response)                                                                                           
} catch (error) {
  res.json({mensagem: "Erro do Servidor"})                                                                                 
}
}
const atualizarFeedback = async(req, res)=>{
const {id} = req.params
const {sendId, receiveId} = req.body
try {
    const response = await prisma.feedback.update({
   data:{sendId,
   receiveId
   }, where: {id}
    })
    res.json({mensagem: "Feedback Atualizado Com Sucesso"})                                                                                               
} catch (error) {
    res.json({mensagem: "Erro do Servidor"})                                                                                                
}
}

const apagarFeedback = async(req, res)=>{
const {id}=req.params
try {
    const response = await prisma.feedback.findFirst({
where: {id}
    })
    res.json({mensagem: "Feedeback Eliminado com Sucesso"})                                                                                       
} catch (error) {
    res.json({mensagem: "Erro do Servidor"})                                            
}
}

const pegarUserFeedback = async(req, res)=>{
   try {
   const response = await prisma.feedback.findFirst({
      include:{
         receiver: true,
         sender:true
      },
   where: {
      OR: [
         {
            receiveId: req.userId
         },
         {
            sendId: req.userId
         }
      ]
   },
   orderBy:{
      dataFedeback: "desc"
   }
   })
     res.json(response)                                                                                                 
   } catch (error) {
     res.json({mensagem: "Erro do Servidor"})                                                                                  
   }
   }

   const getMensagem = async(req, res)=>{
      try {
       
      const {receivId} = req.params
      const {skip = 0, take = 20} =  req.query

      const total = await prisma.feedback.count({

            where: {
      
               OR: [
                  {
                     sendId: req.userId, 
                     receiveId: receivId
                  },
                  {
                     sendId:receivId, 
                     receiveId: req.userId
                  },
               ]
            }
         })


      const toatalPagin = Math.ceil(total/take)
      const numeVezs = take*toatalPagin
      const response = await prisma.feedback.findMany({
      include: {
      sender: true,
      receiver: true
      },
      where: {

         OR: [
            {
               sendId: req.userId, 
               receiveId: receivId
            },
            {
               sendId:receivId, 
               receiveId: req.userId
            },
           
         ]
      },
      skip: Number(skip),
      take: Number(take)
      }) 
      const paginacao = {
         toatalPagin: toatalPagin, 
         numeVezs: numeVezs,
         paginaAnterior: Number(skip ) === 0 || toatalPagin === 1 ? false: true, 
         paginaProxima: numeVezs - Number(skip )=== Number(take) || toatalPagin <= 1 ? false: true,
         skip: Number(skip), 
         take: take
        } 
      res.json({response: response, paginacao: paginacao})
      } catch (error) {
       res.json(error.message)  
      }
   }
   
   const lerMensagem  = async(req, res)=>{
      const {mensagemLida} = req.body
      const {id} = req.params
      try {
          const response = await prisma.feedback.update({
         data:{mensagemLida},
          where: {id}
          })
          res.json({mensagem: "Mensagem lida Com Sucesso"})                                                                                               
      } catch (error) {
          res.json({mensagem: "Erro do Servidor"})                                                                                                
      }
      }

      const getConversa = async(req, res)=>{
         try {
          
         const {receivId} = req.params
         const response = await prisma.user.findMany({
         // Para incluir as tabelas a serem relacionados
            include: {
         receiverFeedback: true,
         senderFeedback: true
         },
         //
         where: {
              //
            OR: [
               {
                  receiverFeedback: {
                     some: {receiveId: receivId}
                  }
               },
               {
                  // 
                  senderFeedback: {
                     some: {sendId:receivId}
                  }
               },
              
            ]
            
         },
       
         })  
        

         res.json(response)
         } catch (error) {
          res.json(error)  
         }
      }


export {criarFeedback, pegarFeedback,
   atualizarFeedback, apagarFeedback,
   pegarUmFeedback, pegarUserFeedback,
   getMensagem, lerMensagem, getConversa}