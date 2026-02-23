import { Router } from "express";
import * as brawlersController from "../controllers/brawlers-controller";
import * as trioController from "../controllers/trios-controller"

const router = Router();

router.get("/brawlers/list", brawlersController.getBrawlers);
router.get("/brawlers/:name", brawlersController.getBrawlerByName);
router.post("/brawlers", brawlersController.postBrawler);
router.delete("/brawlers/:name", brawlersController.deleteBrawler);
router.patch("/brawlers/:name", brawlersController.updateBrawler);

router.get("/trios/list", trioController.getTrios)

export default router;