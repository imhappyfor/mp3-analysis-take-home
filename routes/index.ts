import { Router } from "express";
import {fileUploadRouter} from "./file-upload"


const router = Router();


router.use(fileUploadRouter);


export { router };