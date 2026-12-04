import {Router} from "experess";
import * as tarefas from "./controllers/tarefasControllers.js";

const router = Router()

router.get("/", tarefasConstrollers.listarTarefas);

router.post("/", tarefasControllers.criarTarefas);
router.put("/:id", tarefasControllers.atualizarTarefas);
router.delete("/:id", tarefasControllers.deletarTarefas);
router.get("/:id", tarefasControllers.listarTarefasPorId);

export default router

