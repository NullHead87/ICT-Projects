import express from "express";
const router = express.Router();

import {
  renderHome,
  renderVehicles,
  renderUsers,
  renderNewVehicle,
  renderNewUser,
  createVehiclePage,
  createUserPage
} from "../controllers/pages.js";

router.get("/", renderHome);

router.get("/vehicles", renderVehicles);
router.get("/vehicles/new", renderNewVehicle);
router.post("/vehicles/new", createVehiclePage);

router.get("/users", renderUsers);
router.get("/users/new", renderNewUser);
router.post("/users/new", createUserPage);

export default router;