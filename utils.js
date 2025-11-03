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
