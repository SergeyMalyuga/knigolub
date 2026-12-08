import {Router} from "express";
import {requireAuth} from "../middleware/require-auth.middleware";
import {authHandler} from "../utils/auth-handler.utils";
import {MessageController} from "../controllers/message.controller";

const router = Router();
const messageController = new MessageController();

router.post(
    "/",
    requireAuth,
    authHandler((req, res, next) =>
        messageController.createMessage(req, res, next),
    ),
);

router.get(
    "/",
    requireAuth,
    authHandler((req, res, next) =>
        messageController.getMessages(req, res, next),
    ),
);

router.patch(
    "/:id",
    requireAuth,
    authHandler((req, res, next) =>
        messageController.updateMessage(req, res, next),
    ),
);

router.delete('/:id',
    requireAuth,
    authHandler((req, res, next) =>
        messageController.deleteMessage(req, res, next)),)

export default router;
