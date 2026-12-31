import { StatusCodes } from "http-status-codes";

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, msg: "Internal server error" });
};

export default errorHandler;