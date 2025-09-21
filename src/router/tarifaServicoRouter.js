import express from 'express'
import { apagarTarifa, atualizarTarifa, criarTarifa, pegarTarifas, pegarUmaTarifa, relatorioTarifa } from '../controllers/tarifaServicoControllers.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
const routa = new express();

routa.post("/tarifa", authorization, /*can(["listar"]), canRoler(["admin"]),*/ criarTarifa)
routa.get("/tarifa", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarTarifas)
routa.put("/tarifa/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ atualizarTarifa)
routa.get("/tarifa/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarUmaTarifa)
routa.delete("/tarifa/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ apagarTarifa)

routa.get("/tarifa", authorization, relatorioTarifa)


export default routa