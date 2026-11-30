import * as service from "../services/usuariosService.js";

// Listar todos
export async function listarUsuarios(req, res) {
    try {
        const usuarios = await service.listarUsuarios();

        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// Cria
export async function criarUsuarios(req, res) {
    try {
        const usuario = await service.criarUsuarios(req.body);

        res.status(201).json(usuario);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// atualizar
export async function atualizarUsuarios(req, res) {
    try {
        const usuario = await service.atualizarUsuarios(
            req.params.id,
            req.body
        );

        res.status(200).json(usuario);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// deletar
export async function deletarUsuarios(req, res) {
    try {
        const usuario = await service.deletarUsuarios(req.params.id);

        res.status(200).json(usuario);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// listar por id
export async function listarUsuariosPorId(req, res) {
    try {
        const usuario = await service.listarUsuariosPorId(req.params.id);

        res.status(200).json(usuario);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}