import * as tarefasModel from '../models/tarefas.models.js';

export async function listarTarefas() {
    return await tarefasModel.listar();
}

export async function criarTarefa(tarefa) {
    return await tarefasModel.inserir(tarefa);
}

export async function buscarTarefaPorId(id) {
    return await tarefasModel.buscarPorId(id);
}

export async function atualizarTarefa(id, dados) {
    return await tarefasModel.atualizar(id, dados);
}

export async function deletarTarefa(id) {
    return await tarefasModel.deletar(id);
}