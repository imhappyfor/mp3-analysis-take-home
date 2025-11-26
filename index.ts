import express from "express";
import bodyParser from "body-parser";
import fileUpload from "express-fileupload";
import {router} from "./routes";
import 'dotenv/config';

const PORT = process.env.PORT || 3000;
const app = express();

/***********************************
 Middleware for parsing file uploads
************************************/
app.use(fileUpload());

/******
 Routes
*******/
app.use(router);



app.listen(PORT, () => {
  console.log(`Integration service running on port ${PORT}`);
});
