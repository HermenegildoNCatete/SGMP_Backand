import express from 'express'
import { apagarFuncion, atualizarFuncion, criarFuncion, pegarFuncion, pegarUmFuncion, relatorioFuncionario, searchFuncionario} from '../controllers/funcionarioController.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
const routa = express();

routa.post("/funcionario", authorization, /*canRoler(["admin"]),*/ criarFuncion)
routa.get("/funcionario", authorization, /*canRoler(["admin"]),*/ pegarFuncion)
routa.put("/funcionario/:id", authorization, /*canRoler(["admin"]),*/ atualizarFuncion)
routa.get("/funcionario/:id", authorization, /*canRoler(["admin"]),*/ pegarUmFuncion)
routa.delete("/funcionario/:id", authorization, /*canRoler(["admin"]),*/ apagarFuncion)

routa.get("/relatorio_funcionario", authorization, /*canRoler(["admin"]),*/ relatorioFuncionario)


routa.post("/search_funcionario", authorization, /*canRoler(["admin"]),*/ searchFuncionario)

export default routa