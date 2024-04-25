var express = require("express");
var router = express.Router();
const imageUploadService = require("../services/imageUploadService");
const path = require('path');
const env = process.env;


router.post("/image", async function (req, res, next) {
  try {
    const imageUpload = await imageUploadService.writeCarouselImage(req.body.image);
    if (imageUpload === null) {
      return res.json({ data: null, message: "Falied" });
    }
    res.json({ data: imageUpload, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

router.get("/images", async function (req, res, next) {
  try {
    // console.log("Trying to fetch the images for carousel");
    const storedImages = await imageUploadService.getStoredImages();
    // console.log("fetch the image");

    if (storedImages === null) {
      return res.json({ data: null, message: "No images found" });
    }

    res.json({ data: storedImages, message: "Success" });
  } catch (err) {
    res.json({ message: err });
  }
});

// Serve individual images based on their filenames
// router.get("/:filename", async (req, res, next) => {
//   // console.log("Get individual image");
//   try {
//     const imageName = req.params.filename;
//     console.log("Requested image name:", imageName);
    
//     const imageURL = await imageUploadService.getStoredImage(imageName);
//     console.log("Retrieved image URL:", imageURL);

//     if (imageURL) {
//       console.log("Sending image data to frontend...");

//       // Determine image type from filename extension
//       const extension = imageName.split('.').pop().toLowerCase();
//       let contentType = '';
//       switch (extension) {
//         case 'jpg':
//         case 'jpeg':
//           contentType = 'image/jpeg';
//           break;
//         case 'png':
//           contentType = 'image/png';
//           break;
//         default:
//           throw new Error('Unsupported image type');
//       }

//       res.setHeader('Content-Type', contentType);
//       // Send image data as response
//       res.send(imageURL);
//     } else {
//       console.log("Image not found");
//       res.status(404).send('Image not found');
//     }
//   } catch (error) {
//     console.error('Error rendering image:', error);
//     res.status(500).send('Internal Server Error');
//   }
// });

router.delete("/images", async (req, res, next) => {
  try {
    const success = await imageUploadService.deleteAllCarouselImages();
    if (success) {
      res.json({ message: "All carousel images deleted successfully" });
    } else {
      res.json({ message: "Failed to delete carousel images" });
    }
  } catch (error) {
    console.error("Error deleting carousel images:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});


module.exports = router;
