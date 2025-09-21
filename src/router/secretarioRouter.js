import express from 'express'
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
import { apagarSecretario, atualizarSecretario, criarSecretario, pegarSecretario, pegarUmSecretario, relatoriosecretario, searchsecretario } from '../controllers/secretarioController.js';
const routa = express();

routa.post("/secretario", authorization, /*canRoler(["admin"]),*/ criarSecretario)
routa.get("/secretario", authorization, /*canRoler(["admin"]),*/ pegarSecretario)
routa.put("/secretario/:id", authorization, /*canRoler(["admin"]),*/ atualizarSecretario)
routa.get("/secretario/:id", authorization, /*canRoler(["admin"]),*/ pegarUmSecretario)
routa.delete("/secretario/:id", authorization, /*canRoler(["admin"]),*/ apagarSecretario)

routa.get("/relatorio_secretario", authorization, /*canRoler(["admin"]),*/ relatoriosecretario)


routa.post("/search_secretario", authorization, /*canRoler(["admin"]),*/ searchsecretario )

export default routa