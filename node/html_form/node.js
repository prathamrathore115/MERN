const requestHandler = (req, res) => {
  //   console.log(req);
  if (req.url === "/" && req.method == "GET") {
    res.setHeader("content-type", "text/html");
    res.write("<html>");
    res.write("<head></head>");

    res.write("<body>");
    res.write("<h1> hello </h1>");
    res.write(`<form action="/submit" method="POST">
                <input type="text" name="username" placeholder="Enter your name">
                <button type="submit">Submit</button>
            </form>`);
    res.write("</body>");
    res.write("</html>");
    res.end();
  } else if (req.url === "/submit" && req.method == "POST") {
    const body = [];
    req.on("data", (chunk) => {
      console.log(chunk);
      body.push(chunk);
    });
    req.on("end", () => {
      const bufdata = Buffer.concat(body).toString();
      const urldata = new URLSearchParams(bufdata);
      const objdata = {};
      for ([key, vlue] of urldata) {
        objdata[key] = vlue;
      }

      console.log(objdata);
    });

    res.setHeader("content-type", "text/html");
    res.write(`<h1>Thank you! Received:</h1>`);
    res.end();
      
  }
};

module.exports = requestHandler;
