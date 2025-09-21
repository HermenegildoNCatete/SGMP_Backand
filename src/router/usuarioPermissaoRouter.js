import express from 'express'
import { apagarUsuarioPerm, atualizarUsuarioPerm, criarUsuarioPerm, pegarUmUsuaPerm, pegarUsuarioPerm } from '../controllers/usuarioPermissaoController.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
import can from '../middlewere/can.js';
const routa = express();

routa.post("/usuarioPerm", authorization, /*can(["listar"]), canRoler(["admin"]),*/ criarUsuarioPerm)
routa.get("/usuarioPerm", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarUsuarioPerm)
routa.put("/usuarioPerm/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ atualizarUsuarioPerm)
routa.get("/usuarioPerm/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/  pegarUmUsuaPerm)
routa.delete("/usuarioPerm/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ apagarUsuarioPerm)

export default routa