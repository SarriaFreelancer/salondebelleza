import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface StylistAvailabilityAttributes {
  id: number;
  stylistId: number;
  dayOfWeek:
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday";
  startTime: string;
  endTime: string;
}

interface StylistAvailabilityCreationAttributes
  extends Optional<StylistAvailabilityAttributes, "id"> {}

class StylistAvailability
  extends Model<
    StylistAvailabilityAttributes,
    StylistAvailabilityCreationAttributes
  >
  implements StylistAvailabilityAttributes
{
  public id!: number;
  public stylistId!: number;
  public dayOfWeek!:
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday";
  public startTime!: string;
  public endTime!: string;
}

StylistAvailability.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    stylistId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    dayOfWeek: {
      type: DataTypes.ENUM(
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday"
      ),
      allowNull: false,
    },
    startTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "stylist_availability",
    timestamps: true,
  }
);

export default StylistAvailability;
