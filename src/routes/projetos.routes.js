import { Router } from "express";
import * as projetosControllers from "../controllers/projetosControllers.js";

const router = Router();

router.get("/", projetosControllers.listarProjetos);
router.post("/", projetosControllers.criarProjetos);
router.put("/:id", projetosControllers.atualizarProjetos);
router.delete("/:id", projetosControllers.deletarProjetos);
router.get("/:id", projetosControllers.listarProjetosPorId);

export default router;