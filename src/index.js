import express from 'express'
import cors from 'cors'
const app = express();

import { Server } from "socket.io";
import http from "http";

const server = http.createServer(app); // Cria o servidor HTTP
const io = new Server(server,
{
cors: {
origin: "*", // Permitir conexões do frontend React
},
}
); 


import usuario from './router/usuarioRouter.js'
import residuo from './router/residuoRouter.js'
import coleta from  './router/coletaRouter.js'
import destino from './router/destinoRouter.js'
import relatorio from './router/relatorioRouter.js'
import pagamento from './router/pagamentosRouter.js'
import roteiro from './router/roteiroRouter.js'
import usuarioPerm from './router/usuarioPermissaoRouter.js'
import permissao from './router/permissaoRouter.js'
import feedback from './router/feedbackRouter.js'
import funcionario from './router/funcionarioRouter.js'
import veiculos from './router/veiculosRouter.js'
import tarifa from './router/tarifaServicoRouter.js'
import secretario from './router/secretarioRouter.js'
import motorista from './router/motoristaRouter.js'
import role from './router/roleRouter.js'
import roleUsuario from './router/roleUsuarioRouter.js'
import { connected, socketMensagem } from './util/socket.js';



app.use(express.static("public"));
app.use(cors({ origin: "http://localhost:5173" }))
app.use(express.json())

app.use(usuario)
app.use(residuo)
app.use(coleta)
app.use(destino)
app.use(relatorio)
app.use(pagamento)
app.use(roteiro)
app.use(usuarioPerm)
app.use(permissao)
app.use(feedback)
app.use(funcionario)
app.use(veiculos)
app.use(tarifa)
app.use(motorista)
app.use(secretario)
app.use(role)
app.use(roleUsuario)



io.on("connection", (socket) => {                                                                                                
socketMensagem(socket, io)
connected(socket)
})

server.listen(4444, ()=>{
console.log("Servidor de teste correndo na porta 4444")
})

///express = servidor 


// Tabelas feitas 

