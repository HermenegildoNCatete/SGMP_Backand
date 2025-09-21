import express from 'express'
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
import { apagarMotorista, atualizarMotorista, criarMotorista, pegarMotorista, pegarUmMotorista, relatorioMotorista, searchMotorista } from '../controllers/motoristaController.js';
const routa = express();

routa.post("/motorista", authorization, /*canRoler(["admin"]),*/ criarMotorista)
routa.get("/motorista", authorization, /*canRoler(["admin"]),*/ pegarMotorista)
routa.put("/motorista/:id", authorization, /*canRoler(["admin"]),*/ atualizarMotorista)
routa.get("/motorista/:id", authorization, /*canRoler(["admin"]),*/ pegarUmMotorista)
routa.delete("/motorista/:id", authorization, /*canRoler(["admin"]),*/ apagarMotorista)

routa.get("/relatorio_motorista", authorization, /*canRoler(["admin"]),*/ relatorioMotorista)


routa.post("/search_motorista", authorization, /*canRoler(["admin"]),*/ searchMotorista)

export default routa