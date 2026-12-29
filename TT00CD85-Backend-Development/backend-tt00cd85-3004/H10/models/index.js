import Vehicle from "./Vehicle.js";
import User from "./User.js";

// Yksi käyttäjä voi omistaa monta ajoneuvoa
User.hasMany(Vehicle, {
  foreignKey: {
    name: "userId",
    allowNull: false
  },
  onDelete: "CASCADE"
});

// Jokainen ajoneuvo kuuluu yhdelle käyttäjälle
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