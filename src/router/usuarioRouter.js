import express from 'express'
import { 
atualizarUsuario, 
criarUsuario, 
deleteUsuario, 
getUsuario, 
logar, 
pegarUmUsuario, 
searchUser, 
usuarioLogado
} from '../controllers/usuarios.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js'

const routa = express();

routa.post("/usuario", criarUsuario) // nao podde levar authorizecao
routa.get("/usuario", authorization,  getUsuario)
routa.put("/usuario/:id",authorization,  atualizarUsuario)
routa.delete("/usuario/:id", authorization, deleteUsuario)
routa.get("/usuario/:id", authorization, pegarUmUsuario)
routa.post("/login", logar) // nao podde levar authorizecao

routa.get("/usuario_logado", authorization, usuarioLogado) // nao podde levar authorizecao
routa.post("/search_user", authorization, searchUser)

export default routa

// os que nao podem levar authorizacao 
// o can vai para todos 
// o canRoler vai para todos 
// can(["listar"]) esta permissao e para o sistema ou administrador


// primeiro fazer o login 

//quem deve levar as permissoes todas tabelas que um sistema precisa para o funcionamento dela a 100% descartando o usuario