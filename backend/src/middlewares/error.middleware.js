const errorHandler =
 (
  err,
  req,
  res,
  next
 ) => {

  const statusCode =
   err.statusCode || 500;

  const message =
   err.message ||
   "Internal Server Error";

  // Log full error for debugging (development)
  console.error(err);

  res.status(statusCode).json({
    success: false,
    message,
  });

};

module.exports =
 errorHandler;