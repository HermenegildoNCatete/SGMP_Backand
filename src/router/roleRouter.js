import express from 'express'
import { apagarRole, atualizarRoler, criarRoler, pegarRole, pegarUmRole } from '../controllers/roleController.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';

const routa = express();

routa.post("/role", authorization, /*can(["listar"]), canRoler(["admin"]),*/ criarRoler)
routa.get("/role", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarRole)
routa.put("/role/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ atualizarRoler)
routa.get("/role/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarUmRole)
routa.delete("/role/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ apagarRole)

export default routa