const http = require("http");

const server = http.createServer((req, res) => {
  // GET /students
  if (req.method === "GET" && req.url === "/students") {
    const students = [
      {
        name: "Alade Seye",
        grade: "A",
        major: "Computer Science"
      },
        {
        name: "Ogunmepon Sunday",
        grade: "B+",
        major: "Information Technology"
        },
        {
            name: "Gilmore Serah",
            grade: "A-",
            major: "Software Engineering"
        }
    ];

    res.writeHead(200,{
       "Content-Type" : "application/json"
    });

res.end(JSON.stringify (students));
  }
  else if (req.method === "GET" && req.url === "/about") {
    res.writeHead(200,{
        "Content-Type" : "text/plain"
    })
    res.end("My name is Johnson, i'm a computer science major");
  }


else {
    res.writeHead(404,{
        "Content-Type" : "text/plain"
    })
    res.end("404 - Page Not Found");
}
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

// http://localhost:3000/students → returns the 3 students as JSON
// http://localhost:3000/about → returns the About message
// http://localhost:3000/anything → returns 404 - Page Not Found



// this is a copyright of alade seye
