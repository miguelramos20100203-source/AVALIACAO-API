import * as usuariosModel from '../models/usuarios.models.js';

export async function listarUsuarios() {
    return await usuariosModel.listar();
}

export async function criarUsuario(usuario) {
    return await usuariosModel.inserir(usuario);
}

export async function buscarUsuarioPorId(id) {
    return await usuariosModel.buscarPorId(id);
}

export async function atualizarUsuario(id, dados) {
    return await usuariosModel.atualizar(id, dados);
}

export async function deletarUsuario(id) {
    return await usuariosModel.deletar(id);
}