import { ObjectId } from "mongodb";
import { obterBanco } from "../config/database.js";

const colecao = () => obterBanco().collection("tarefas");

function formatar(tarefa) {
    if (!tarefa) return null;

    const { _id, ...dados } = tarefa;
    return { ...dados, id: _id.toString() };
}

function converterId(id) {
    if (!ObjectId.isValid(id)) {
        throw new Error("ID de tarefa inválido.");
    }

    return new ObjectId(id);
}

// Listar todas
export async function listarTarefas() {
    const tarefas = await colecao().find().toArray();
    return tarefas.map(formatar);
}

// Criar
export async function criarTarefas(dados) {
    const resultado = await colecao().insertOne(dados);

    return formatar({
        ...dados,
        _id: resultado.insertedId
    });
}

// Atualizar
export async function atualizarTarefas(id, dados) {
    const _id = converterId(id);

    const { _id: ignorado, id: idIgnorado, ...dadosAtualizados } = dados;

    await colecao().updateOne(
        { _id },
        { $set: dadosAtualizados }
    );

    const tarefa = await colecao().findOne({ _id });

    return formatar(tarefa);
}

// Deletar
export async function deletarTarefas(id) {
    const _id = converterId(id);
    const tarefa = await colecao().findOne({ _id });

    if (!tarefa) return null;

    await colecao().deleteOne({ _id });

    return formatar(tarefa);
}

// Buscar por ID
export async function listarTarefasPorId(id) {
    const _id = converterId(id);
    const tarefa = await colecao().findOne({ _id });

    return formatar(tarefa);
}