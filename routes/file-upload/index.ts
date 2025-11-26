import { Router } from "express";
import { uploadMP3 } from "../../controllers/file-upload-controller";

const fileUploadRouter = Router();

fileUploadRouter.post('/file-upload', uploadMP3);

export { fileUploadRouter };