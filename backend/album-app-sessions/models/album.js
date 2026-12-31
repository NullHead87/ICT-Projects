import mongoose from "mongoose";

const albumSchema = new mongoose.Schema(
  {
    artist: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    year: {
      type: Number,
      required: true
    },
    genre: {
      type: String,
      required: true
    },
    tracks: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Album = mongoose.model("Album", albumSchema);

export default Album;