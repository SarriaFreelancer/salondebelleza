import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";
import StylistAvailability from "./StylistAvailability.model";

Stylist.hasMany(StylistAvailability, {
  foreignKey: "stylistId",
  as: "availability",
  onDelete: "CASCADE",
});

StylistAvailability.belongsTo(Stylist, {
  foreignKey: "stylistId",
});


interface StylistAttributes {
    id: number;
    name: string;
    description?: string;
    photoUrl?: string;
}

interface StylistCreationAttributes extends Optional<StylistAttributes, "id"> {}

class Stylist extends Model<StylistAttributes, StylistCreationAttributes>
    implements StylistAttributes {
    public id!: number;
    public name!: string;
    public description?: string;
    public photoUrl?: string;
}

Stylist.init(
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
        description: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        photoUrl: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: "stylists",
        timestamps: true,
    }
);

export default Stylist;