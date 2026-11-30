import * as service from "../services/tarefasService.js";

// listar
export async function listarTarefas(req, res) {
    try {
        const tarefas = await service.listarTarefas();

        res.status(200).json(tarefas);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// criar
export async function criarTarefas(req, res) {
    try {
        const tarefa = await service.criarTarefas(req.body);

        res.status(201).json(tarefa);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// atualizar
export async function atualizarTarefas(req, res) {
    try {
        const tarefa = await service.atualizarTarefas(
            req.params.id,
            req.body
        );

        res.status(200).json(tarefa);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// deletar
export async function deletarTarefas(req, res) {
    try {
        const tarefa = await service.deletarTarefas(req.params.id);

        res.status(200).json(tarefa);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

// listar por id
export async function listarTarefasPorId(req, res) {
    try {
        const tarefa = await service.listarTarefasPorId(req.params.id);

        res.status(200).json(tarefa);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}