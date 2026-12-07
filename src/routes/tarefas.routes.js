import { Router } from "express";
import * as tarefasControllers from "../controllers/tarefasControllers.js";

const router = Router();

router.get("/", tarefasControllers.listarTarefas);
router.post("/", tarefasControllers.criarTarefas);
router.put("/:id", tarefasControllers.atualizarTarefas);
router.delete("/:id", tarefasControllers.deletarTarefas);
router.get("/:id", tarefasControllers.listarTarefasPorId);

export default router; 