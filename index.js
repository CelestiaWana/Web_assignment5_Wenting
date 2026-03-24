// https://expressjs.com/en/guide/routing.html

// REQUIRES:use Node.js with Express.js
const express = require("express");
const app = express();
app.use(express.json());
const fs = require("fs");

// just like a simple web server like Apache web server
// we are mapping file system paths to the app's virtual paths
//Use the folder structure
app.use(express.static("./public"));
app.use("/js", express.static("./public/js"));
app.use("/css", express.static("./public/css"));
app.use("/img", express.static("./public/img"));
app.use("/fonts", express.static("./public/fonts"));

app.get("/", function (req, res) {
  // retrieve and send an HTML document from the file system
  let doc = fs.readFileSync("./app/html/index.html", "utf8");
  res.send(doc);
});

app.get("/api/data-json", function (req, res) {
  let doc = fs.readFileSync("./app/data/data.json", "utf8");
  // just send the text stream
  res.send(doc);
});

app.get("/api/data-html", function (req, res) {
  let doc = fs.readFileSync("./app/data/data.html", "utf8");
  // just send the text stream
  res.send(doc);
});

// for resource not found (i.e., 404)
app.use(function (req, res, next) {
  // this could be a separate file too - but you'd have to make sure that you have the path
  // correct, otherewise, you'd get a 404 on the 404 (actually a 500 on the 404)
  res
    .status(404)
    .send(
      "<html><head><title>Page not found!</title></head><body><p>Nothing here.</p></body></html>",
    );
});

// RUN SERVER
let port = 8000;
app.listen(port, function () {});

//Remove test output on the server as well as in the browser
