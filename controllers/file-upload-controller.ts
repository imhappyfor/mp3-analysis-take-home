import fileUploadService from "../services/file-upload-service";
import type {Request, Response} from "express";


export const uploadMP3 = (req: Request, res: Response) => {

  // the mp3 file is send using multipart/form-data with the key "mp3upload"
  const mp3upload = req?.files?.mp3upload;

  if (!mp3upload) {
    return res.status(400).json({ error: "MP3 file is required" });
  }

  if (Array.isArray(mp3upload)) {
    return res.status(400).json({ error: "Multiple files not supported" });
  }

  const frameCount = fileUploadService.parseMP3File(mp3upload.data);


  if (frameCount === 0) {
    return res.status(400).json({ error: "No valid MP3 frames found" });
  }

  return res.json({ frameCount });

}