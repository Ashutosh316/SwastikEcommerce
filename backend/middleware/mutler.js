import multer from "multer";

const storage = multer.memoryStorage();
export const singleUpload = multer({storage}).single("file");


// Configure multer to handle multiple file uploads (up to 10 files)
export const multipleUpload = multer({ storage }).array("files", 10);