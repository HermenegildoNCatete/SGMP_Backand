import express from 'express'
import { apagarColeta, atualizarColeta, criarColeta, pegarColeta, pegarUmaColeta, RelatorioOrdemColetas, searchColeta } from '../controllers/coletaControllers.js'
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
const routa = express();

routa.post("/coleta", authorization, criarColeta)
routa.get("/coleta", authorization, canRoler(["admin"]), pegarColeta)
routa.put("/coleta/:id", authorization, canRoler(["admin"]), atualizarColeta)
routa.get("/coleta/:id", authorization, pegarUmaColeta)
routa.delete("/coleta/:id", authorization, apagarColeta)

routa.post("/relatorio_coleta", authorization, RelatorioOrdemColetas)

routa.post("/search_coleta", authorization, canRoler(["admin"]), searchColeta)

export default routa