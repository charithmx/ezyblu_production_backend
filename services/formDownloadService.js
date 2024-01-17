var fs = require("fs");

function buildHtml(body) {
  var header = "";

  // concatenate header string
  // concatenate body string

  return (
    "<!DOCTYPE html>" +
    "<html><head>" +
    header +
    "</head><body>" +
    body +
    "</body></html>"
  );
}

async function formFileCreate(name, body) {
  return new Promise((resolve, reject) => {
    var fileName = "./files/" + name + ".html";
    var stream = fs.createWriteStream(fileName);
    try {
      stream.once("open", function (fd) {
        var html = buildHtml(body);

        stream.end(html);
      });
      resolve(fileName);
    } catch (err) {
        throw err;
    }
  });
}

module.exports = {
  formFileCreate,
};
