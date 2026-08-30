// http method for node.js
const http = require("http");

// create a server using http module
const server = http.createServer((req, res) => {

// if (formula) statement for request and response for student
  if (req.method === "GET" && req.url === "/students") {

    // array of student objects
    const students = [
      {
        name: "Alice Johnson",
        grade: "A",
        major: "Computer Science"
      },
      {
        name: "Michael Smith",
        grade: "B+",
        major: "Information Technology"
      },
      {
        name: "Sarah Williams",
        grade: "A-",
        major: "Software Engineering"
      }
    ];
// array ends here

// the request and response formula
    res.writeHead(200, {
      "Content-Type": "application/json"
    });

    res.end(JSON.stringify(students));
  }

  // GET /about
  else if (req.method === "GET" && req.url === "/about") {
    res.writeHead(200, {
      "Content-Type": "text/plain"
    });

    res.end("My name is Alice and this is my Web Development class.");
  }

  // Any other URL
  else {
    res.writeHead(404, {
      "Content-Type": "text/plain"
    });

    res.end("404 - Page Not Found");
  }
});

// Start the server and assigning the server wanted
const PORT = 3000;

// intergrating the port into local host
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

// http://localhost:3000/students → returns the 3 students as JSON
// http://localhost:3000/about → returns the About message
// http://localhost:3000/anything → returns 404 - Page Not Found