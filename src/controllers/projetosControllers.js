import * as service from "../services/projetosService.js";

// listar todos 
export async function listarProjetos(req, res) {
    try {
        const projetos = await service.listarProjetos();

        res.status(200).json(projetos);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// criar
export async function criarProjetos(req, res) {
    try {
        const projeto = await service.criarProjetos(req.body);

        res.status(201).json(projeto);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// atualizar
export async function atualizarProjetos(req, res) {
    try {
        const projeto = await service.atualizarProjetos(
            req.params.id,
            req.body
        );

        res.status(200).json(projeto);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// deletar
export async function deletarProjetos(req, res) {
    try {
        const projeto = await service.deletarProjetos(req.params.id);

        res.status(200).json(projeto);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// listar por id
export async function listarProjetosPorId(req, res) {
    try {
        const projeto = await service.listarProjetosPorId(req.params.id);

        res.status(200).json(projeto);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}