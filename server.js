import http from "http";
import { routes } from "./src/routes.js";
import { matchRoute } from "./src/utils.js";

// Create a local server to receive data from
const server = http.createServer();

// Listen to the request event
server.on("request", (req, res) => {
  // get all the routes for that method
  const methodRoutes =  routes[req.method];
  if (!methodRoutes) {
    res.writeHead(405);
    return res.end("Method not Allowed");
  }

  // find the exact route to handle
  for (const route of methodRoutes) {
    if (matchRoute(req.url, route)) return route.handler(req, res);
  }

  res.writeHead(404);
  res.end("Route Not Found!");
});

// run on wildcard address and specified port
const port = process.env.port ?? 4000;
server.listen(port, "0.0.0.0", () =>
  console.log(`Server is running at 0.0.0.0:${port}`)
);
