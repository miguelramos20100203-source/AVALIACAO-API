import { Router } from "express";
import * as usuariosController from "../controllers/usuariosControllers.js";

const router = Router();

router.get("/", usuariosController.listarUsuarios);
router.post("/", usuariosController.criarUsuarios);
router.put("/:id", usuariosController.atualizarUsuarios);
router.delete("/:id", usuariosController.deletarUsuarios);
router.get("/:id", usuariosController.listarUsuariosPorId);

export default router;