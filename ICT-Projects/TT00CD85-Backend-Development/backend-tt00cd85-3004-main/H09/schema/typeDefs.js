export const typeDefs = `#graphql
  type Album {
    id: ID!
    artist: String!
    title: String!
    year: Int!
  }

  type Query {
    albums: [Album!]!
    album(id: ID!): Album
  }

  type Mutation {
    deleteAlbum(id: ID!): Album
  }
`;