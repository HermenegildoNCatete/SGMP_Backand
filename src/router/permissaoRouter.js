import express from 'express'
import { apagarPermissao, atualizarPermissao, criarPermissao, pegarPermissao, pegarUmaPermissao } from '../controllers/permissaoController.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
const routa = express();

routa.post("/permissao", authorization, /*can(["listar"]), canRoler(["admin"]),*/ criarPermissao)
routa.get("/permissao", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarPermissao)
routa.put("/permissao/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ atualizarPermissao)
routa.get("/permissao/:id", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarUmaPermissao)
routa.delete("/permissao/:id", authorization, /*can(["listar"]), canRoler(["admin "]),*/apagarPermissao)

export default routa

