import express from 'express'
import { apagarRoteiro, atualizarRoteiro, criarRoteiro, pegarRoteiro, pegarUmAgente, relatorioRoteiroColeta } from '../controllers/roteiroControllers.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
const routa = express();

routa.post("/roteiro", authorization, criarRoteiro)
routa.get("/roteiro", authorization,  pegarRoteiro)
routa.put("/roteiro/:id", authorization,  atualizarRoteiro)
routa.get("/roteiro/:id", authorization,  pegarUmAgente)
routa.delete("/roteiro/:id", authorization,  apagarRoteiro)

routa.get("/relatorio_roteiroColeta", authorization, /*canRoler(["admin"]),*/ relatorioRoteiroColeta)

export default routa