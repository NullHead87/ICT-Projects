import Album from "../models/album.js";
import AppError from "../utils/appError.js"; // H06T04 – custom error class

export async function getAllAlbums(req, res, next) {
  try {
    const { sort, year, fields, search, startYear, endYear, page, limit } = req.query;

    const filter = {};

    // H05T02 – year filter
    if (year) {
      filter.year = Number(year);
    }

    // H05T05 – vuosiväli
    if (startYear || endYear) {
      filter.year = {};

      if (startYear) {
        filter.year.$gte = Number(startYear);
      }

      if (endYear) {
        filter.year.$lte = Number(endYear);
      }
    }

    // H05T04 – regex search for artist and title
    if (search) {
      // Escape regex metacharacters so user input is matched literally
      const safeSearch = String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { artist: { $regex: safeSearch, $options: "i" } },
        { title: { $regex: safeSearch, $options: "i" } }
      ];
    }

    let query = Album.find(filter);

    // H05T03 – fields selection
    if (fields) {
      const fieldList = fields.split(",").join(" ");
      query = query.select(fieldList);
    }

    // H05T01 – sorting
    if (sort) {
      query = query.sort(sort);
    }

    // H05T06 – pagination
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;
    const skip = (pageNumber - 1) * limitNumber;

    query = query.skip(skip).limit(limitNumber);

    const totalItems = await Album.countDocuments(filter);
    const totalPages = Math.ceil(totalItems / limitNumber);

    const albums = await query.exec();

    res.json({
      pagination: {
        totalItems,
        totalPages,
        currentPage: pageNumber,
        limit: limitNumber,
        hasNextPage: pageNumber < totalPages,
        hasPrevPage: pageNumber > 1
      },
      data: albums
    });
  } catch (error) {
    next(error); // H06T04 – central error handling
  }
}

export async function getAlbumById(req, res, next) {
  try {
    const album = await Album.findById(req.params.id).exec();

    if (!album) {
      throw new AppError("Album not found", 404); // H06T04 – custom error
    }

    res.json({
      ...album.toJSON(),
      isClassic: album.isClassic()
    });
  } catch (error) {
    next(error); // H06T04
  }
}

export async function getAlbumsByGenre(req, res, next) {
  try {
    const albums = await Album.findByGenre(req.params.genre);
    res.json(albums);
  } catch (error) {
    next(error); // H06T04
  }
}

export async function createAlbum(req, res, next) {
  try {
    const { artist, title, trackCount, year, genre } = req.body;

    const newAlbum = await Album.create({
      artist,
      title,
      trackCount,
      year,
      genre
    });

    res.status(201).json({
      ...newAlbum.toJSON(),
      isClassic: newAlbum.isClassic()
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return next(new AppError(error.message, 400)); // H06T04 – validation error handling
    }

    next(error); // H06T04
  }
}

export async function updateAlbum(req, res, next) {
  try {
    const album = await Album.findById(req.params.id).exec();

    if (!album) {
      throw new AppError("Album not found", 404); // H06T04
    }

    album.artist = req.body.artist;
    album.title = req.body.title;
    album.trackCount = req.body.trackCount;
    album.year = req.body.year;
    album.genre = req.body.genre;

    const savedAlbum = await album.save();

    res.json({
      ...savedAlbum.toJSON(),
      isClassic: savedAlbum.isClassic()
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return next(new AppError(error.message, 400)); // H06T04
    }

    next(error); // H06T04
  }
}

export async function deleteAlbum(req, res, next) {
  try {
    const deletedAlbum = await Album.findByIdAndDelete(req.params.id).exec();

    if (!deletedAlbum) {
      throw new AppError("Album not found", 404); // H06T04
    }

    res.json({ message: "Album deleted successfully" });
  } catch (error) {
    next(error); // H06T04
  }
}