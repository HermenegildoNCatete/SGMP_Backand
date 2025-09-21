import express from 'express'
import { apagarDestino, atualizarDestino, criarDestino, pegarDestino, pegarUmDestino, relatorioDestino, searchDestino } from '../controllers/destinoControllers.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';

const routa = express();

routa.post("/destino", authorization, /*canRoler(["admin"]),*/ criarDestino)
routa.get("/destino", authorization, /*canRoler(["admin"]),*/ pegarDestino)
routa.put("/destino/:id", authorization, /*canRoler(["admin"]),*/ atualizarDestino)
routa.get("/destino/:id", authorization, /*canRoler(["admin"]),*/ pegarUmDestino)
routa.delete("/destino/:id", authorization, /*canRoler(["admin"]),*/ apagarDestino)

routa.get("/relatorio_destino", authorization, /*canRoler(["admin"]),*/ relatorioDestino)

routa.post("/search_destino", authorization, /*canRoler(["admin"]),*/ searchDestino)


export default routa