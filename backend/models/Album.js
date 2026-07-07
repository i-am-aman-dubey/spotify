import mongoose from "mongoose";

const albumSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    thumbnail: {
      id: String,
      url: String,
    },
  },
  {
    timestamps: true,
  },
);

const albumModel = mongoose.model("album", albumSchema);

export default albumModel;
