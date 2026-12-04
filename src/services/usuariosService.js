import { ObjectId } from "mongodb";
import { obterBanco } from "../config/database.js";

const colecao = () => obterBanco().collection("usuarios");

function formatar(usuario) {
    if (!usuario) return null;

    const { _id, ...dados } = usuario;
    return { ...dados, id: _id.toString() };
}

function converterId(id) {
    if (!ObjectId.isValid(id)) {
        throw new Error("ID de usuário inválido.");
    }

    return new ObjectId(id);
}

// Listar todos
export async function listarUsuarios() {
    const usuarios = await colecao().find().toArray();
    return usuarios.map(formatar);
}

// Criar
export async function criarUsuarios(dados) {
    const resultado = await colecao().insertOne(dados);

    return formatar({
        ...dados,
        _id: resultado.insertedId
    });
}

// Atualizar
export async function atualizarUsuarios(id, dados) {
    const _id = converterId(id);

    const { _id: ignorado, id: idIgnorado, ...dadosAtualizados } = dados;

    await colecao().updateOne(
        { _id },
        { $set: dadosAtualizados }
    );

    const usuario = await colecao().findOne({ _id });

    return formatar(usuario);
}

// Deletar
export async function deletarUsuarios(id) {
    const _id = converterId(id);
    const usuario = await colecao().findOne({ _id });

    if (!usuario) return null;

    await colecao().deleteOne({ _id });

    return formatar(usuario);
}

// Buscar por ID
export async function listarUsuariosPorId(id) {
    const _id = converterId(id);
    const usuario = await colecao().findOne({ _id });

    return formatar(usuario);
}