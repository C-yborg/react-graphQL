# React + GraphQL 博客 Demo 设计文档

**日期：** 2026-03-04
**目标：** 学习 GraphQL 在 React 项目中的应用

---

## 技术栈

| 层 | 技术 | 说明 |
|---|---|---|
| 前端框架 | React + Vite | 使用 Vite 快速启动 |
| GraphQL 客户端 | urql | 轻量级，API 简洁 |
| 路由 | React Router v6 | 页面导航 |
| 后端 | Apollo Server | 本地 Mock，内存数据 |

---

## 项目结构

```
react-graphQL/
├── server/
│   ├── index.js       # Apollo Server 入口（端口 4000）
│   ├── schema.js      # GraphQL Schema 定义
│   └── resolvers.js   # Resolver（内存数据）
└── client/
    ├── src/
    │   ├── components/
    │   │   ├── PostList.jsx     # 文章列表页
    │   │   ├── PostDetail.jsx   # 文章详情 + 评论
    │   │   └── CreatePost.jsx   # 新建文章表单
    │   ├── queries/
    │   │   ├── posts.js         # Query 语句
    │   │   └── mutations.js     # Mutation 语句
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

---

## 数据模型（GraphQL Schema）

```graphql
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
```

---

## 页面功能

| 路由 | 组件 | GraphQL 操作 |
|---|---|---|
| `/` | PostList | `Query posts` |
| `/post/:id` | PostDetail | `Query post(id)` + 嵌套 comments |
| `/new` | CreatePost | `Mutation createPost` |

---

## 涵盖的 GraphQL 学习点

1. **Query** — 查询列表、按 ID 查询单条
2. **嵌套查询** — Post 下包含 Comments
3. **Mutation** — 创建、删除
4. **urql Hooks** — `useQuery`、`useMutation`
5. **GraphQL Playground** — 通过 Apollo Server 内置界面调试

---

## 端口

- 后端：`http://localhost:4000/graphql`
- 前端：`http://localhost:5173`
