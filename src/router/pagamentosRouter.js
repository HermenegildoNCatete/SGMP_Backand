import express from 'express'
import { apagarPagamentos, atualizarPagamento, criarPagamentos, pegarPagamentos, pegarUmPagamento, relatorioPagamento, search_pagamento_admin, searchPagamento } from '../controllers/pagamentosControllers.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
import can from '../middlewere/can.js';
const routa = express();

routa.post("/pagamento", authorization, /*can(["listar"]), canRoler(["admin"]),*/ criarPagamentos)
routa.get("/pagamento", authorization, /*can(["listar"]), canRoler(["admin"]),*/ pegarPagamentos)
routa.put("/pagamento/:id", authorization, /*canRoler(["admin"]),*/ atualizarPagamento)
routa.get("/pagamento/:id", authorization, /*canRoler(["admin"]),*/ pegarUmPagamento)
routa.delete("/pagamento/:id", authorization, /*canRoler(["admin"]),*/ apagarPagamentos)
routa.post("/relatorio_pagamento", authorization, /*canRoler(["admin"]),*/ relatorioPagamento)

routa.post("/search_pagamento_admin", authorization, canRoler(["admin"]), search_pagamento_admin)
routa.post("/search_pagamento", authorization, canRoler(["admin"]), searchPagamento)

export default routa