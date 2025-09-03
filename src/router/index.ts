import express from "express";
import temperatureController from "../controller/temperatureController";
import postsController from "../controller/postsController";

const router = express.Router();

router.get("/temperature", temperatureController.getTemperature);
router.get("/posts", postsController.getPosts);
router.get("/filterPosts", postsController.filterPosts);

export default router;
