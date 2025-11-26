# MP3 File Upload API

This API allows users to upload MP3 files for processing. The uploaded files are analyzed to extract total frame size. There is only one endpoint for uploading MP3 files.

## Endpoints

### POST /file-upload

Uploads an MP3 file.

#### Request

- Content-Type: multipart/form-data
- Form Data:
  - mp3upload: [file] (required)

#### Response

- 200 OK
  - Content-Type: application/json
  - Body:
    ```json
    {
      "frameCount": 123
    }
    ```

- 400 Bad Request
  - Content-Type: application/json
  - Body:
    ```json
    {
      "error": "MP3 file is required"
    }
    ```


## Setup and Running

1. Install dependencies:
```bash
npm install
```
2. Start the server:
```bash
npm start
```
3. The server will run on `http://localhost:3000` by default.


## Testing
You can test the file upload functionality using tools like Postman or curl by sending a POST request to `http://localhost:3000/file-upload` with an MP3 file in the form data.

example curl command NOTE: update the file path to point to an actual mp3 file on your system:
```bash
curl --request POST \
  --url http://localhost:3000/file-upload \
  --header 'Content-Type: multipart/form-data' \
  --form 'mp3upload=@/Users/supercoder/Downloads/mp3-analysis/sample (2).mp3'
```

## Validation methodology

The frameCount was validated using the ffprobe tool from the FFmpeg suite. The command used was:

```bash
ffprobe -select_streams a:0 -count_frames \
  -show_entries stream=nb_read_frames \
  -of default=nokey=1:noprint_wrappers=1 \
  "sample (2).mp3"
```

With the sample file provided, ffprobe returned a frame count of 6089, which matches the output from the API.