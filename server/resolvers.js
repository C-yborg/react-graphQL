// 内存数据库（Mock 数据）
let posts = [
  {
    id: '1',
    title: 'GraphQL 入门指南',
    content: 'GraphQL 是一种用于 API 的查询语言，它让客户端能够精确地请求所需的数据。',
    author: '张三',
    createdAt: '2026-03-01',
    comments: [
      { id: 'c1', text: '写得很好！', author: '李四' },
      { id: 'c2', text: '学到了很多', author: '王五' },
    ],
  },
  {
    id: '2',
    title: 'urql vs Apollo Client',
    content: 'urql 是一个轻量级的 GraphQL 客户端，API 简洁，适合不需要复杂缓存的场景。',
    author: '李四',
    createdAt: '2026-03-02',
    comments: [{ id: 'c3', text: '对比很清晰', author: '张三' }],
  },
];

let nextId = 3;

export const resolvers = {
  Query: {
    posts: () => posts,
    post: (_, { id }) => posts.find((p) => p.id === id) ?? null,
  },
  Mutation: {
    createPost: (_, { title, content, author }) => {
      const post = {
        id: String(nextId++),
        title,
        content,
        author,
        createdAt: new Date().toISOString().split('T')[0],
        comments: [],
      };
      posts.push(post);
      return post;
    },
    deletePost: (_, { id }) => {
      const index = posts.findIndex((p) => p.id === id);
      if (index === -1) return false;
      posts.splice(index, 1);
      return true;
    },
  },
};
