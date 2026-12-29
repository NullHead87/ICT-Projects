import { StatusCodes } from "http-status-codes";
import { User, Vehicle } from "../models/index.js";

const getUsers = async (req, res) => {
  const users = await User.findAll({
    include: {
      model: Vehicle,
      attributes: ["id", "make", "model", "type", "license_plate", "commissioned"]
    }
  });

  res.status(StatusCodes.OK).json({
    success: true,
    data: users
  });
};

const createUser = async (req, res) => {
  const { name, username } = req.body;

  const user = await User.create({ name, username });

  res.status(StatusCodes.CREATED).json({
    success: true,
    data: user
  });
};

export {
  getUsers,
  createUser
};