# React + GraphQL 博客 Demo

一个用于学习 GraphQL 在 React 项目中应用的 Demo，包含完整的前后端实现。

## 技术栈

| 层 | 技术 |
|---|---|
| 前端框架 | React 18 + Vite |
| GraphQL 客户端 | urql |
| 路由 | React Router v6 |
| 后端 | Apollo Server 4 |
| 数据存储 | 内存（Mock 数据） |

## 项目结构

```
react-graphQL/
├── server/
│   ├── index.js       # Apollo Server 入口（端口 4000）
│   ├── schema.js      # GraphQL Schema 定义
│   └── resolvers.js   # Resolver 逻辑 + Mock 数据
└── client/
    └── src/
        ├── pages/
        │   ├── PostList.jsx     # 文章列表页（Query + 删除 Mutation）
        │   ├── PostDetail.jsx   # 文章详情页（嵌套 Query）
        │   └── CreatePost.jsx   # 新建文章页（Mutation）
        ├── urqlClient.js        # urql 客户端配置
        ├── main.jsx             # 应用入口
        └── App.jsx              # 路由配置
```

## 快速开始

**1. 安装根目录依赖**

```bash
npm install
```

**2. 安装后端依赖**

```bash
cd server && npm install
```

**3. 安装前端依赖**

```bash
cd client && npm install
```

**4. 启动开发环境**（需要两个终端）

```bash
# 终端 1：启动 GraphQL 后端
node server/index.js

# 终端 2：启动 React 前端
npm run dev --prefix client
```

或使用根目录脚本一键启动：

```bash
npm run dev
```

**5. 访问应用**

- 前端：http://localhost:5173
- GraphQL Sandbox（调试界面）：http://localhost:4000

## 功能列表

| 功能 | 路由 | GraphQL 操作 |
|---|---|---|
| 查看文章列表 | `/` | `Query posts` |
| 查看文章详情 + 评论 | `/post/:id` | `Query post(id)`（嵌套） |
| 新建文章 | `/new` | `Mutation createPost` |
| 删除文章 | `/`（列表页） | `Mutation deletePost` |

## GraphQL Schema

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

## 涵盖的 GraphQL 学习点

- **Query 基础** — 查询列表（`posts`）
- **Query 变量** — 按 ID 查询（`post(id: $id)`）
- **嵌套查询** — Post 中包含 Comments
- **Mutation** — 创建（`createPost`）和删除（`deletePost`）
- **urql Hooks** — `useQuery`、`useMutation`、`reexecuteQuery`
- **缓存刷新** — 使用 `requestPolicy: 'network-only'` 强制重新请求
