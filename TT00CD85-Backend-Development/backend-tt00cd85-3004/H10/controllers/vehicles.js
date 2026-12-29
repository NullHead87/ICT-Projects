import { StatusCodes } from "http-status-codes";
import { Vehicle, User } from "../models/index.js";

const getVehicles = async (req, res) => {
  const vehicles = await Vehicle.findAll({
    attributes: { exclude: ["userId"] },
    include: {
      model: User,
      attributes: ["id", "name", "username"]
    }
  });

  res.status(StatusCodes.OK).json({
    success: true,
    data: vehicles
  });
};

const createVehicle = async (req, res) => {
  const { make, model, type, license_plate, commissioned, userId } = req.body;

  if (!userId) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      msg: "userId is required"
    });
  }

  const checkUser = await User.findByPk(userId);

  if (!checkUser) {
    return res.status(StatusCodes.NOT_FOUND).json({
      success: false,
      msg: "User not found"
    });
  }

  const vehicle = await Vehicle.create({
    make,
    model,
    type,
    license_plate,
    commissioned,
    userId
  });

  res.status(StatusCodes.CREATED).json({
    success: true,
    data: vehicle
  });
};

const getSingleVehicle = async (req, res) => {
  res.status(StatusCodes.OK).json({
    success: true,
    data: req.vehicle
  });
};

const updateVehicle = async (req, res) => {
  req.vehicle.commissioned = !req.vehicle.commissioned;
  await req.vehicle.save();

  res.status(StatusCodes.OK).json({
    success: true,
    data: req.vehicle
  });
};

const deleteVehicle = async (req, res) => {
  await req.vehicle.destroy();

  res.status(StatusCodes.OK).json({
    success: true
  });
};

export {
  getVehicles,
  createVehicle,
  getSingleVehicle,
  updateVehicle,
  deleteVehicle
};