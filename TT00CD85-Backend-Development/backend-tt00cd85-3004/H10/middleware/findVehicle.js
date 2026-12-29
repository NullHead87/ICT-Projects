import { Vehicle, User } from "../models/index.js";
import { StatusCodes } from "http-status-codes";

const findVehicle = async (req, res, next) => {
  req.vehicle = await Vehicle.findByPk(req.params.id, {
    attributes: { exclude: ["userId"] },
    include: {
      model: User,
      attributes: ["id", "name", "username"]
    }
  });

  if (!req.vehicle) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .json({ success: false, msg: `No vehicle found with id ${req.params.id}` });
  }

  next();
};

export default findVehicle;