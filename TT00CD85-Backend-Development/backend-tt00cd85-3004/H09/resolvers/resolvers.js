import Album from "../models/album.js";

export const resolvers = {
  Query: {
    albums: async () => {
      return await Album.find({});
    },

    album: async (_, args) => {
      return await Album.findById(args.id);
    }
  },

  Mutation: {
    deleteAlbum: async (_, args) => {
      return await Album.findByIdAndDelete(args.id);
    }
  }
};