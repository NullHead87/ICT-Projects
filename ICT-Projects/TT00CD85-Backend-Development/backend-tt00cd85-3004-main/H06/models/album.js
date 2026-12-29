import mongoose from "mongoose";

const allowedGenres = [
  "Rock",
  "Pop",
  "Hip Hop",
  "Jazz",
  "Metal",
  "Classical",
  "Electronic",
  "Blues",
  "Country",
  "Folk"
];

const albumSchema = new mongoose.Schema(
  {
    artist: {
      type: String,
      required: [true, "Artist name is required"],
      minlength: [3, "Artist name must be at least 3 characters long"],
      maxlength: [50, "Artist name cannot exceed 50 characters"],
      trim: true
    },
    title: {
      type: String,
      required: [true, "Album title is required"],
      minlength: [3, "Album title must be at least 3 characters long"],
      maxlength: [50, "Album title cannot exceed 50 characters"],
      trim: true
    },
    trackCount: {
      type: Number,
      required: [true, "Track count is required"],
      min: [1, "Track count must be greater than 0"],
      max: [100, "Track count cannot be more than 100"]
    },
    year: {
      type: Number,
      required: [true, "Release year is required"],
      min: [1900, "Release year must be at least 1900"],
      validate: {
        validator: function (value) {
          const currentYear = new Date().getFullYear();
          return value <= currentYear;
        },
        message: "Release year cannot be in the future"
      }
    },
    genre: {
      type: String,
      required: [true, "Genre is required"],
      enum: {
        values: allowedGenres,
        message: "Genre must be one of the allowed values"
      }
    },
    artistTitle: {
      type: String,
      validate: {
        validator: async function () {
          const Album = this.constructor;

          const existingAlbum = await Album.findOne({
            artist: this.artist,
            title: this.title,
            _id: { $ne: this._id }
          }).exec();

          return !existingAlbum;
        },
        message: "An album with this artist and title already exists"
      }
    }
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Virtual property
albumSchema.virtual("ageInYears").get(function () {
  const currentYear = new Date().getFullYear();
  return currentYear - this.year;
});

// Instanssimetodi
albumSchema.methods.isClassic = function () {
  return this.ageInYears > 25;
};

// Staattinen metodi
albumSchema.statics.findByGenre = function (genre) {
  return this.find({ genre }).exec();
};

// Pre-validate hook
albumSchema.pre("validate", function () {
  this.artistTitle = `${this.artist}::${this.title}`;
});

const Album = mongoose.model("Album", albumSchema);

export default Album;