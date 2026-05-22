import { Router } from "express";
import { syncUser } from "../controllers/userController";
import { requireAuth } from "@clerk/express";

const router = Router();

// /api/users/sync - POST => clerk와 db 동기화

router.post("/sync", requireAuth(), syncUser);

export default router;