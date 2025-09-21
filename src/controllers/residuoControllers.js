import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient();

const criarResiduo = async(req, res)=>{
const {nome, clasFiccao, descricao, requistColta,  fk_localDestino} = req.body
 if (!nome || !clasFiccao || !descricao || !requistColta || !fk_localDestino)
    return ("Prencha os Campos")
try {
    const response = await prisma.tipoResiduo.create({
    data:{
    nome,
    clasFiccao,
    descricao,
    requistColta,
    fk_localDestino
    }
    })
    res.json({mensagem: "Sucesso"})                                                                                                
} catch (error) {
    res.json({mensagem: error.message})                                                                                                
}
}

const pegarResiduo = async(req, res)=>{
try {
    const response = await prisma.tipoResiduo.findMany()
    res.json({response})
} catch (error) {
    res.json({mensagem: error.message})
}
}

const atualizarResiduo = async(req, res)=>{
    const {id} =req.params
const {nome, clasFiccao, descricao, requistColta, fk_localDestino} = req.body
try {
    await prisma.tipoResiduo.update({
    data:{
        nome,
        clasFiccao,
        descricao,
        requistColta,
        fk_localDestino
    },
    where: {id}
    })
    res.json({mensagem: "Residuo atualizado com Sucesso"})
} catch (error) {
    res.json({mensagem: error.message})
}
}

const apagarResiduo = async(req, res)=>{
    const {id} = req.params
    try {
        await prisma.tipoResiduo.delete({
        where: {id}
        })
        res.json({mensagem: "Residuo eliminado com Sucesso"})
    } catch (error) {
        res.json({mensagem: error.message})
    }
}

const pegarUmResiduo = async(req, res)=>{
 const {id} = req.params
 try {
    const response = await prisma.tipoResiduo.findFirst({
    where: {id}
    })
    res.json(response)
 } catch (error) {
    res.json({mensagem: error.message})
 }
}
export {criarResiduo, pegarResiduo, atualizarResiduo, apagarResiduo, pegarUmResiduo}