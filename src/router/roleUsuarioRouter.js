import express from 'express'
import { apagarRoleUsuario, atualizarRoleUsuario, criarRoleUsuario, pegarRoleUsuario, pegarUmRoleUsuario } from '../controllers/roleUsuarioController.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';

const routa = express();

routa.post("/roleUsuario", authorization, /*can(["listar"]), canRoler(["admin"]),*/ criarRoleUsuario)
routa.get("/roleUsuario", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarRoleUsuario)
routa.put("/roleUsuario/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ atualizarRoleUsuario)
routa.get("/roleUsuario/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarUmRoleUsuario)
routa.delete("/roleUsuario/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ apagarRoleUsuario)

export default routa