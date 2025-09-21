import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Metodo para associar o usario do navegador e do usuario logado
let users = [];
const connected = (socket) => {
  // socket e para escutar
  socket.on("connected", (userId) => { //pega o id e associa com a pagina que esta logado

    users[userId] = socket.id;

  });
};


const socketMensagem = (socket, io) => {
  //Metod para enviando mensagem no usuario especifico
  socket.on("sendMessege", async (data) => {
  
    const response = await prisma.user.findFirst({
      where: { id: data.receiveId },
    });
    // criamos um objeto para receber a sms enviada
    const messagem = {
      sendId: data?.sendId,
      receiveId: data?.receiveId,
      mensagem: data.mensagem
    };
    console.log(data)
    if (response) {
      const userSend = await prisma.user.findFirst({
        where: {
          id: data.sendId,
        },
      });

      if (userSend) {
        socket.to(users[response.id])
          .emit("messageReceived", messagem);
      }
    }
  });
// para ver se o usuario esta desconectado
  socket.on("disconnect", () => {
    // console.log("disconectado");
  });
};

export {connected, socketMensagem}

//npm istal 







//const uma coisa que nao sera alterado 
//let para uma coisa que sera alterado