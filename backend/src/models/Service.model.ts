import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";
import Appointment from "./appointment.model";

interface ServiceAttributes {
  id: number;
  name: string;
  duration: number;
  description?: string;
  price: number;
}

interface ServiceCreationAttributes extends Optional<ServiceAttributes, "id"> {}

class Service extends Model<ServiceAttributes, ServiceCreationAttributes>
  implements ServiceAttributes {
  public id!: number;
  public name!: string;
  public duration!: number;
  public description?: string;
  public price!: number;
}

Service.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "services",
    timestamps: true,
  }
);

export default Service;
