var buffer = require('buffer').Buffer;
var path = require('path');
var fs = require('fs');
var url = require('url');
const { uuid } = require("uuidv4");
const Element = require("../models/Element");
const env = process.env;

async function writeImage(image) {
    if (image) {
        let imageName = '';
        try {
            var buf = buffer.from(image.image, 'base64');
            if (image.imageType === 'jpeg') {
                imageName = `${uuid()}.jpg`
            } else {
                imageName = `${uuid()}.${image.imageType}`
            }

            fs.writeFile(
              path.join(`./${env.FILE_UPLOAD_LOCATION}/`, imageName),
              buf,
                function (error) {
                if (error) {
                  console.log('error:',error);
                  return null;
                } else {
                  console.log("File created from base64 string!");
                }
              }
            );
            return (
              `http://localhost:${env.PORT || '3005'}/` + imageName
            );
            
        } catch (error) {
            console.log(error)
        }
    }
    else {
        return null;
    }
}

async function writeCarouselImage(image) {
  if (image) {
      let imageName = '';
      try {
          var buf = buffer.from(image.image, 'base64');
          if (image.imageType === 'jpeg') {
              imageName = `${uuid()}.jpg`
          } else {
              imageName = `${uuid()}.${image.imageType}`
          }

          fs.writeFile(
            path.join(`./${env.CAROUSEL_UPLOAD_LOCATION}/`, imageName),
            buf,
              function (error) {
              if (error) {
                console.log('error:',error);
                return null;
              } else {
                console.log("File created from base64 string!");
              }
            }
          );
          return (
            `http://localhost:${env.PORT || '3005'}/` + imageName
          );
          
      } catch (error) {
          console.log(error)
      }
  }
  else {
      return null;
  }
}

// This function is used to fetch the all the images that related to carousel
async function getStoredImages() {
  try {
      const uploadLocation = path.join(`${env.CAROUSEL_UPLOAD_LOCATION}/`);
      
      const files = fs.readdirSync(uploadLocation);

      const imageFiles = files.filter(file => /\.(jpg|jpeg|png)$/i.test(file));

      const imageUrls = imageFiles.map(file => `http://localhost:${env.PORT || '3005'}/${file}`);
      // const imageUrls = imageFiles.map(file => `${env.FILE_UPLOAD_LOCATION}/${file}`);
      
      console.log("imageURL:- ",imageUrls);
      return imageUrls;
  } catch (error) {
      console.error("Error fetching stored images:", error);
      return null;
  }
}

async function deleteAllCarouselImages() {
  try {
    const uploadLocation = path.join(env.CAROUSEL_UPLOAD_LOCATION);

    // Read all files in the upload location
    const files = fs.readdirSync(uploadLocation);

    // Iterate over each file and delete it
    files.forEach(file => {
      const filePath = path.join(uploadLocation, file);
      fs.unlinkSync(filePath); // Delete the file
    });

    console.log("All carousel images deleted successfully");
    return true; // Indicate successful deletion
  } catch (error) {
    console.error("Error deleting carousel images:", error);
    return false; // Indicate failure
  }
}

module.exports = { writeImage, writeCarouselImage, getStoredImages, deleteAllCarouselImages }