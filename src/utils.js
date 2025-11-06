// simply call the given function
// send the error to user in catch
// close connection in finally
export const asyncHandler = (fn) => {
  return async (req, res) => {
    try {
      await fn(req, res);
    } catch (error) {
      res.writeHead(400, error.message);
    } finally {
      res.end();
    }
  };
};

export const getStreamData = (req) => {
  let body = "";

  return new Promise((resolve, reject) => {
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => resolve(body));
    req.on("error", (err) => reject("failed to get data from stream:", err));
  });
};

export const getId = (req) => {
  const lastSlash = req.url.lastIndexOf("/");
  const firstSlash = req.url.indexOf("/");

  if (firstSlash === lastSlash) throw new Error("provide student id");

  return req.url.slice(lastSlash + 1);
};

export const matchRoute = (url, { exact, path }) => {
  return exact ? url === path : url.startsWith(path);
};
