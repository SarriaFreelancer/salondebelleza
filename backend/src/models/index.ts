import Appointment from "./appointment.model";
import Service from "./Service.model";
import Stylist from "./Stylist.model";
import Customer from "./Customer.model";
import StylistAvailability from "./StylistAvailability.model";

// Appointment a Service y Stylist
Appointment.belongsTo(Service, { foreignKey: "serviceId" });
Appointment.belongsTo(Stylist, { foreignKey: "stylistId" });
Appointment.belongsTo(Customer, { foreignKey: "userId" });

// Relacion inversa
Service.hasMany(Appointment, { foreignKey: "serviceId" });
Stylist.hasMany(Appointment, { foreignKey: "stylistId" });
Customer.hasMany(Appointment, { foreignKey: "userId" });

// Stylist -> Availability
Stylist.hasMany(StylistAvailability, {
  foreignKey: "stylistId",
  as: "availability",
  onDelete: "CASCADE",
});

StylistAvailability.belongsTo(Stylist, {
  foreignKey: "stylistId",
});

