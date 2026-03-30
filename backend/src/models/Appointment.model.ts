import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

export type AppointmentStatus = "scheduled" | "confirmed" | "cancelled";

interface AppointmentAttributes {
  id: number;
  userId: number;
  serviceId: number;
  stylistId: number;
  start: Date;
  end: Date;
  status: AppointmentStatus;
  notes?: string;
}

interface AppointmentCreationAttributes
  extends Optional<AppointmentAttributes, "id" | "status" | "notes"> {}

class Appointment
  extends Model<AppointmentAttributes, AppointmentCreationAttributes>
  implements AppointmentAttributes
{
  public id!: number;
  public userId!: number;
  public serviceId!: number;
  public stylistId!: number;
  public start!: Date;
  public end!: Date;
  public status!: AppointmentStatus;
  public notes?: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Appointment.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },

    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },

    serviceId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },

    stylistId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },

    start: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    end: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM("scheduled", "confirmed", "cancelled", "completed"),
      allowNull: false,
      defaultValue: "scheduled",
    },

    notes: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "appointments",
    timestamps: true,
  }
);


export default Appointment;
