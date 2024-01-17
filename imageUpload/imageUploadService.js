var buffer = require('buffer').Buffer;
var path = require('path');
var fs = require('fs');
var url = require('url');
const { uuid } = require("uuidv4");
const Element = require("../models/Element");

async function decodeBase64Img(img) {
    if (img) {
        let imageName = '';
        let imageElement = img.imageElement;
        try {
            var buf = buffer.from(img.image, 'base64');
            if (img.imageType === 'jpeg') {
                imageName = `${uuid()}.jpg`
            } else {
                imageName = `${uuid()}.${img.imageType}`
            }

            fs.writeFile(path.join('var/www/html/uploads/', imageName), buf, function(error) {
                if (error) {
                    console.log(error)
                    throw error;
                } else {
                    console.log('File created from base64 string!');
                    return updatedElement;
                }
            });
            imageElement.properties.imageUrl = path.join('/uploads/', imageName);
            const updatedElement = await Element.updateOne({ _id: imageElement._id }, { $set: imageElement });
        } catch (error) {
            console.log(error)
        }
    }
    return false;
}

module.exports = { decodeBase64Img }