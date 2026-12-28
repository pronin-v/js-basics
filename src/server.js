import http from "http";

import users from "./users.json" with { type: "json" };



class Server {
  _pageSize = 4;

  constructor() {
    this._server = http.createServer((request, response) => {
      this._request = request;
      this._response = response;

      let requestUrl = new URL(`http://localhost${this._request.url}`);

      if (this._request.method !== "GET") {
        return this.sendBadRequestError("Only GET requests are allowed.");
      }

      if (
        requestUrl.pathname !== "/api" &&
        requestUrl.pathname.startsWith("/api/") === false
      ) {
        return this.sendBadRequestError("Use /api path for requests");
      }

      this.route(requestUrl);
    });
  }

  run() {
    this._server.listen(
      3000,
      () => console.log("http://localhost:3000")
    );
  }

  route(requestUrl) {
    // Prepare head
    this._response.writeHead(200, {
      "content-type": "application/json",
      "Access-Control-Allow-Origin": null
    });

    if (requestUrl.pathname.startsWith("/api/users") === false) {
      this._response.end(JSON.stringify({ error: "Wrong path" }));
      return;
    }

    const userId = requestUrl.searchParams.get("id");
    if (!userId) {
      let page = requestUrl.searchParams.get("page") ?? 0;
      this.sendAllUsers(page);
      return;
    }

    const user = users.find(u => u.id === userId);
    if (!user) {
      this._response.end(JSON.stringify({
        error: `No user with id: ${userId}.`
      }));
      return;
    }

    this._response.end(JSON.stringify({
      error: null,
      data: user
    }));
  }

  sendBadRequestError(message) {
    this._response.writeHead(404);
    this._response.end(message);
  }

  async sendAllUsers(page) {
    let start = page * this._pageSize;
    let end = start + this._pageSize;
    let pageItems = users.slice(start, end);
    let result = {
      data: pageItems,
      nextPageUrl: `http://localhost:3000/api/users/?page=${Number(page) + 1}`
    };

    // Semulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    this._response.end(JSON.stringify(result));
  }
}


let server = new Server();
server.run();

