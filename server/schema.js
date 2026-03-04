export const typeDefs = `#graphql
  type Post {
    id: ID!
    title: String!
    content: String!
    author: String!
    createdAt: String!
    comments: [Comment!]!
  }

  type Comment {
    id: ID!
    text: String!
    author: String!
  }

  type Query {
    posts: [Post!]!
    post(id: ID!): Post
  }

  type Mutation {
    createPost(title: String!, content: String!, author: String!): Post!
    deletePost(id: ID!): Boolean!
  }
`;
