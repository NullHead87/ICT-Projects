import Vehicle from "./vehicle.js";
import User from "./user.js";

// One user can own many vehicles
User.hasMany(Vehicle, {
  foreignKey: {
    name: "userId",
    allowNull: false
  },
  onDelete: "CASCADE"
});

// Every vehicle belongs to one user
Vehicle.belongsTo(User, {
  foreignKey: {
    name: "userId",
    allowNull: false
  }
});

export {
  Vehicle,
  User
};