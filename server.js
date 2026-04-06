const http = require("http"); 



const server = http.createServer((req, res) => {
 
  res.setHeader("Content-Type", "application/json");

  
  if (req.method === "GET" && req.url === "/") {
    res.statusCode = 200;
    res.end(JSON.stringify({
      message: "Server is running successfully"
    }));
  } 
  
  
  else {
    res.statusCode = 404;
    res.end(JSON.stringify({
      message: "Route not found"
    }));
  }
});


const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

