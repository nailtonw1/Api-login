import { Router } from "express";
import * as ctrl from "../controllers/usuario.controller.js";
import { autenticar } from "../middlewares/auth.js";

const router = Router();

router.get("/", autenticar, ctrl.listar);

router.get("/:id", autenticar, ctrl.buscarPorId);

router.post("/", ctrl.criar);

router.put("/:id", autenticar, ctrl.atualizar);

router.delete("/:id", autenticar, ctrl.remover);

export default router;