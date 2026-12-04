import { ObjectId } from "mongodb";
import { obterBanco } from "../config/database.js";

const colecao = () => obterBanco().collection("projetos");

function formatar(projeto) {
    if (!projeto) return null;

    const { _id, ...dados } = projeto;
    return { ...dados, id: _id.toString() };
}

function converterId(id) {
    if (!ObjectId.isValid(id)) {
        throw new Error("ID de projeto inválido.");
    }

    return new ObjectId(id);
}

// Listar todos
export async function listarProjetos() {
    const projetos = await colecao().find().toArray();
    return projetos.map(formatar);
}

// Criar
export async function criarProjetos(dados) {
    const resultado = await colecao().insertOne(dados);

    return formatar({
        ...dados,
        _id: resultado.insertedId
    });
}

// Atualizar
export async function atualizarProjetos(id, dados) {
    const _id = converterId(id);

    const { _id: ignorado, id: idIgnorado, ...dadosAtualizados } = dados;

    await colecao().updateOne(
        { _id },
        { $set: dadosAtualizados }
    );

    const projeto = await colecao().findOne({ _id });

    return formatar(projeto);
}

// Deletar
export async function deletarProjetos(id) {
    const _id = converterId(id);
    const projeto = await colecao().findOne({ _id });

    if (!projeto) return null;

    await colecao().deleteOne({ _id });

    return formatar(projeto);
}

// Buscar por ID
export async function listarProjetosPorId(id) {
    const _id = converterId(id);
    const projeto = await colecao().findOne({ _id });

    return formatar(projeto);
}