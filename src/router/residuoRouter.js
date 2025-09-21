import express from 'express'
import { apagarResiduo, atualizarResiduo, criarResiduo, pegarResiduo, pegarUmResiduo } from '../controllers/residuoControllers.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
import can from '../middlewere/can.js';
const routa = express();

routa.post("/residuo", authorization, criarResiduo)
routa.get("/residuo", authorization, /*canRoler(["admin"]),*/ pegarResiduo)
routa.put("/residuo/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ atualizarResiduo)
routa.get("/residuo/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarUmResiduo)
routa.delete("/residuo/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ apagarResiduo)

// Deve ter permissoes para todos excepto o usuario

export default routa