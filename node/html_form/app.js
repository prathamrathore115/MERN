const HTTP = require("http");
const requestHandler= require('./node')

const server = HTTP.createServer(requestHandler);

server.listen(3000, () => {
  console.log("Server is online");  
});