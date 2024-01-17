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

module.exports = { writeImage }