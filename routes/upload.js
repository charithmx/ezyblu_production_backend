var express = require("express");
var router = express.Router();
// const imageUploadService = require("../imageUpload/imageUploadService")
const imageUploadService = require("../services/imageUploadService")



router.post("/image", async function(req, res, next) {
    try {
        const imageUpload = await imageUploadService.writeImage(req.body.image);
        if(imageUpload === null) {
            return res.json({ data: null, message: "Falied" });
        }
        res.json({ data: imageUpload, message: "Success" });
    } catch (err) {
        res.json({ message: err });
    }
});

module.exports = router