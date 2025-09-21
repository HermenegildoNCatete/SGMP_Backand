import express from 'express'
import {apagarFeedback, atualizarFeedback, criarFeedback, getConversa, getMensagem, lerMensagem, pegarFeedback, pegarUmFeedback, pegarUserFeedback} from '../controllers/feedbackController.js';
import authorization from '../Authorization/authorization.js';
import canRoler from '../middlewere/canRoler.js';
const routa = express();

routa.post("/feedback", authorization, /*canRoler(["admin"]),*/ criarFeedback)
routa.get("/feedback", authorization, /*canRoler(["admin"]),*/ pegarFeedback)
routa.put("/feedback/:id", authorization, /*canRoler(["admin"]),*/ atualizarFeedback)
routa.get("/feedback/:id", authorization, /*canRoler(["admin"]),*/ pegarUmFeedback)
routa.delete("/feedback/:id", authorization, /*canRoler(["admin"]),*/ apagarFeedback)

routa.get("/pegar_user_feedback", authorization, /*canRoler(["admin"]),*/ pegarUserFeedback)

routa.get("/pegar_mensagens/:receivId", authorization, /*canRoler(["admin"]),*/ getMensagem)

routa.put("/mensagem_lida/:id", authorization, /*canRoler(["admin"]),*/ lerMensagem)

routa.get("/pegar_conversa/:id", authorization, /*canRoler(["admin"]),*/ getConversa)


export default routa