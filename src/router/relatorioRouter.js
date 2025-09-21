import express from 'express'
import { apagarRelatorio, atualizarRelatorio, criarRelatorio, pegarRelatorio, pegarUmRelatorio } from '../controllers/relatorioControllers.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
import can from '../middlewere/can.js';
const routa = express();

routa.post("/relatorio", authorization, criarRelatorio)
routa.get("/relatorio", authorization, pegarRelatorio)
routa.put("/relatorio/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ atualizarRelatorio)
routa.get("/relatorio/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarUmRelatorio)
routa.post("/relatorio/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ apagarRelatorio)

export default routa