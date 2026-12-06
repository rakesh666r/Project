import { Router } from "express";
import {
  loginController,
  registerController,
} from "../controllers/auth-controller.js";

const AuthRouter = Router();

AuthRouter.post("/register", registerController);
AuthRouter.post("/login", loginController);

export default AuthRouter;
