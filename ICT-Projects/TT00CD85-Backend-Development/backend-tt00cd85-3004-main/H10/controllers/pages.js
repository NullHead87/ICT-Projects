import { Vehicle, User } from "../models/index.js";

const renderHome = (_req, res) => {
  res.render("home", {
    title: "Ajoneuvot ja käyttäjät"
  });
};

const renderVehicles = async (_req, res) => {
  const vehicles = await Vehicle.findAll({
    include: {
      model: User,
      attributes: ["name", "username"]
    },
    order: [["make", "ASC"]]
  });

  res.render("vehicles", {
    title: "Ajoneuvot",
    vehicles
  });
};

const renderUsers = async (_req, res) => {
  const users = await User.findAll({
    include: {
      model: Vehicle,
      attributes: ["id", "make", "model", "type", "license_plate", "commissioned"]
    },
    order: [["name", "ASC"]]
  });

  res.render("users", {
    title: "Käyttäjät",
    users
  });
};

const renderNewVehicle = async (_req, res) => {
  const users = await User.findAll({
    order: [["name", "ASC"]]
  });

  res.render("new-vehicle", {
    title: "Lisää ajoneuvo",
    users
  });
};

const renderNewUser = (_req, res) => {
  res.render("new-user", {
    title: "Lisää käyttäjä"
  });
};

const createVehiclePage = async (req, res) => {
  const { make, model, type, license_plate, commissioned, userId } = req.body;

  await Vehicle.create({
    make,
    model,
    type,
    license_plate,
    commissioned: commissioned === "true",
    userId
  });

  res.redirect("/vehicles");
};

const createUserPage = async (req, res) => {
  const { name, username } = req.body;

  await User.create({
    name,
    username
  });

  res.redirect("/users");
};

export {
  renderHome,
  renderVehicles,
  renderUsers,
  renderNewVehicle,
  renderNewUser,
  createVehiclePage,
  createUserPage
};