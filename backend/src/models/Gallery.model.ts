import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface GalleryImageAttributes {
  id: number;
  src: string;
  alt: string;
  hint?: string;
}

interface GalleryImageCreationAttributes
  extends Optional<GalleryImageAttributes, "id"> {}

class GalleryImage
  extends Model<GalleryImageAttributes, GalleryImageCreationAttributes>
  implements GalleryImageAttributes
{
  public id!: number;
  public src!: string;
  public alt!: string;
  public hint?: string;
}

GalleryImage.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    src: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    alt: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    hint: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "gallery_images",
    timestamps: true,
  }
);

export default GalleryImage;
