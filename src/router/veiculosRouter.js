import express from 'express'
import { apagarVeiculo, atualizarVeiculo,
                                                                                                    criarveiculo,
pegarUmVeiculo, pegarVeiculos, 
relatorioFrotaVeiculo} from '../controllers/veiculosController.js';
import authorization from '../Authorization/authorization.js';
import can from '../middlewere/can.js';
import canRoler from '../middlewere/canRoler.js';
const routa = new express();

routa.post("/veiculos", authorization, /*canRoler(["admin"]),*/ criarveiculo)
routa.get("/veiculos", authorization, /*can(["listar"]), canRoler(["funcionario", "admin"]),*/ pegarVeiculos)
routa.put("/veiculos/:id", authorization, /*canRoler(["admin"]),*/ atualizarVeiculo)
routa.get("/veiculos/:id",authorization, /*can(["listar"]), canRoler(["funcionario", "admin"]),*/ pegarUmVeiculo)
routa.delete("/veiculos/:id", authorization, /*canRoler(["admin"]),*/ apagarVeiculo)

routa.get("/relatorio_veiculos", /*authorization, canRoler(["admin"]),*/ relatorioFrotaVeiculo)

export default routa

// a rota esta protegida 
// tem que ter permissao, token, 