import * as projetosModel from '../models/projetos.models.js';

export async function listarProjetos() {
    return await projetosModel.listar();
}

export async function criarProjeto(projeto) {
    return await projetosModel.inserir(projeto);
}

export async function buscarProjetoPorId(id) {
    return await projetosModel.buscarPorId(id);
}

export async function atualizarProjeto(id, dados) {
    return await projetosModel.atualizar(id, dados);
}

export async function deletarProjeto(id) {
    return await projetosModel.deletar(id);
}