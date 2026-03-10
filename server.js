const http = require("http");
const PORT = 3000;
let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);

  //get all users
  if (req.method === "GET" && req.url === "/api/users") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(users));
  }
  else if (req.method === "GET" && req.url.startsWith("/api/users/")) {
    const id = req.url.split("/")[3];

    const user = users.find((u) => u.id == id);

    if (!user) {
      res.writeHead(404);
      res.end("User not found");
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(user));
  }
  else if (req.method === "POST" && req.url === "/api/users") {

  let body = "";

  req.on("data", chunk => {
    body += chunk;
  });

  req.on("end", () => {

    const newUser = JSON.parse(body);

    newUser.id = Date.now();

    users.push(newUser);

    res.writeHead(201, { "Content-Type": "application/json" });
    console.log(newUser);
    res.end(JSON.stringify(newUser));
  });

}
else if (req.method === "DELETE" && req.url.startsWith("/api/users/")) {

  const id = req.url.split("/")[3];

  users = users.filter(user => user.id != id);

  res.writeHead(200);
  res.end("User deleted");

}
else {
    res.writeHead(404);
    res.end("Route not found");
  }
});
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});