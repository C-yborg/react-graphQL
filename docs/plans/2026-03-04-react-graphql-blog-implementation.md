# React + GraphQL 博客 Demo 实施计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 搭建一个 React + urql 前端 + Apollo Server 后端的博客 Demo，用于学习 GraphQL 核心概念。

**Architecture:** 本地双服务架构——Apollo Server（端口 4000）提供 GraphQL API，React + Vite（端口 5173）作为前端。数据存储在内存中（Mock 数据），无需数据库。

**Tech Stack:** Node.js + Apollo Server 4, React 18 + Vite, urql, React Router v6

---

### Task 1: 初始化 Git 仓库 & 根目录结构

**Files:**
- Create: `package.json`（根目录，用于统一启动）
- Create: `server/` 目录
- Create: `client/` 目录
- Create: `.gitignore`

**Step 1: 初始化 git 仓库**

```bash
cd /home/yao/zhishou/react-graphQL
git init
```

**Step 2: 创建 .gitignore**

```
node_modules/
dist/
.env
```

**Step 3: 创建根目录 package.json**

```json
{
  "name": "react-graphql-blog",
  "private": true,
  "scripts": {
    "server": "node server/index.js",
    "client": "cd client && npm run dev",
    "dev": "concurrently \"npm run server\" \"npm run client\""
  },
  "devDependencies": {
    "concurrently": "^8.0.0"
  }
}
```

**Step 4: 安装根目录依赖**

```bash
npm install
```

**Step 5: Commit**

```bash
git add .gitignore package.json package-lock.json
git commit -m "chore: 初始化项目根目录结构"
```

---

### Task 2: 搭建 Apollo Server 后端

**Files:**
- Create: `server/package.json`
- Create: `server/schema.js`
- Create: `server/resolvers.js`
- Create: `server/index.js`

**Step 1: 初始化 server/package.json**

```bash
mkdir server && cd server && npm init -y
npm install @apollo/server graphql
```

**Step 2: 创建 server/schema.js**

```js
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
```

**Step 3: 创建 server/resolvers.js（含 Mock 数据）**

```js
// 内存数据库
let posts = [
  {
    id: '1',
    title: 'GraphQL 入门指南',
    content: 'GraphQL 是一种用于 API 的查询语言...',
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
    content: 'urql 是一个轻量级的 GraphQL 客户端...',
    author: '李四',
    createdAt: '2026-03-02',
    comments: [{ id: 'c3', text: '对比很清晰', author: '张三' }],
  },
];

let nextId = 3;
let nextCommentId = 4;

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
```

**Step 4: 创建 server/index.js**

```js
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers.js';

const server = new ApolloServer({ typeDefs, resolvers });

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀 GraphQL 服务已启动：${url}`);
```

**Step 5: 在 server/package.json 中添加 type: module**

在 `server/package.json` 中添加 `"type": "module"`，支持 ES Module。

**Step 6: 验证服务启动**

```bash
cd server && node index.js
```

预期输出：`🚀 GraphQL 服务已启动：http://localhost:4000/`

打开 `http://localhost:4000` 应能看到 Apollo Sandbox（GraphQL 调试界面）。

**Step 7: Commit**

```bash
git add server/
git commit -m "feat: 搭建 Apollo Server GraphQL 后端"
```

---

### Task 3: 初始化 React 前端（Vite + urql + Router）

**Files:**
- Create: `client/`（Vite 脚手架生成）
- Modify: `client/src/main.jsx`
- Create: `client/src/urqlClient.js`

**Step 1: 创建 Vite React 项目**

```bash
cd /home/yao/zhishou/react-graphQL
npm create vite@latest client -- --template react
cd client && npm install
```

**Step 2: 安装 urql 和 React Router**

```bash
npm install urql react-router-dom
```

**Step 3: 创建 client/src/urqlClient.js**

```js
import { createClient } from 'urql';

export const client = createClient({
  url: 'http://localhost:4000/',
});
```

**Step 4: 修改 client/src/main.jsx**

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'urql';
import { BrowserRouter } from 'react-router-dom';
import { client } from './urqlClient';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider value={client}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
```

**Step 5: 验证前端启动**

```bash
cd client && npm run dev
```

预期：`http://localhost:5173` 能打开 Vite 默认页面。

**Step 6: Commit**

```bash
git add client/
git commit -m "feat: 初始化 React 前端（Vite + urql + React Router）"
```

---

### Task 4: 构建 PostList 页面（Query 查询列表）

**Files:**
- Create: `client/src/pages/PostList.jsx`
- Modify: `client/src/App.jsx`

**Step 1: 创建 client/src/pages/PostList.jsx**

```jsx
import { useQuery } from 'urql';
import { Link } from 'react-router-dom';

// GraphQL Query 定义
const POSTS_QUERY = `
  query GetPosts {
    posts {
      id
      title
      author
      createdAt
    }
  }
`;

export default function PostList() {
  // useQuery 返回 [result, reexecuteQuery]
  const [result] = useQuery({ query: POSTS_QUERY });
  const { data, fetching, error } = result;

  if (fetching) return <p>加载中...</p>;
  if (error) return <p>出错了：{error.message}</p>;

  return (
    <div>
      <h1>博客文章列表</h1>
      <Link to="/new">
        <button>+ 新建文章</button>
      </Link>
      <ul>
        {data.posts.map((post) => (
          <li key={post.id}>
            <Link to={`/post/${post.id}`}>
              <h2>{post.title}</h2>
            </Link>
            <p>作者：{post.author} · {post.createdAt}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

**Step 2: 修改 client/src/App.jsx，配置路由**

```jsx
import { Routes, Route } from 'react-router-dom';
import PostList from './pages/PostList';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PostList />} />
    </Routes>
  );
}
```

**Step 3: 验证**

启动前后端，打开 `http://localhost:5173`，应能看到文章列表。

**Step 4: Commit**

```bash
git add client/src/pages/PostList.jsx client/src/App.jsx
git commit -m "feat: 添加文章列表页（useQuery 基础用法）"
```

---

### Task 5: 构建 PostDetail 页面（嵌套 Query）

**Files:**
- Create: `client/src/pages/PostDetail.jsx`
- Modify: `client/src/App.jsx`

**Step 1: 创建 client/src/pages/PostDetail.jsx**

```jsx
import { useQuery } from 'urql';
import { useParams, Link } from 'react-router-dom';

// 嵌套查询：Post 包含 Comments
const POST_DETAIL_QUERY = `
  query GetPost($id: ID!) {
    post(id: $id) {
      id
      title
      content
      author
      createdAt
      comments {
        id
        text
        author
      }
    }
  }
`;

export default function PostDetail() {
  const { id } = useParams();

  // 传入变量 variables
  const [result] = useQuery({
    query: POST_DETAIL_QUERY,
    variables: { id },
  });
  const { data, fetching, error } = result;

  if (fetching) return <p>加载中...</p>;
  if (error) return <p>出错了：{error.message}</p>;
  if (!data.post) return <p>文章不存在</p>;

  const { post } = data;

  return (
    <div>
      <Link to="/">← 返回列表</Link>
      <h1>{post.title}</h1>
      <p>作者：{post.author} · {post.createdAt}</p>
      <p>{post.content}</p>

      <h2>评论（{post.comments.length}）</h2>
      {post.comments.length === 0 && <p>暂无评论</p>}
      <ul>
        {post.comments.map((c) => (
          <li key={c.id}>
            <strong>{c.author}：</strong>{c.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

**Step 2: 在 App.jsx 中添加路由**

```jsx
import PostDetail from './pages/PostDetail';

// 在 Routes 内添加：
<Route path="/post/:id" element={<PostDetail />} />
```

**Step 3: 验证**

点击文章列表中的文章，应跳转到详情页并显示评论。

**Step 4: Commit**

```bash
git add client/src/pages/PostDetail.jsx client/src/App.jsx
git commit -m "feat: 添加文章详情页（嵌套 Query + useParams）"
```

---

### Task 6: 构建 CreatePost 页面（Mutation）

**Files:**
- Create: `client/src/pages/CreatePost.jsx`
- Modify: `client/src/App.jsx`

**Step 1: 创建 client/src/pages/CreatePost.jsx**

```jsx
import { useState } from 'react';
import { useMutation } from 'urql';
import { useNavigate, Link } from 'react-router-dom';

// Mutation 定义
const CREATE_POST_MUTATION = `
  mutation CreatePost($title: String!, $content: String!, $author: String!) {
    createPost(title: $title, content: $content, author: $author) {
      id
    }
  }
`;

export default function CreatePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '', author: '' });

  // useMutation 返回 [result, executeMutation]
  const [result, createPost] = useMutation(CREATE_POST_MUTATION);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await createPost(form);
    if (!error) {
      navigate('/');
    }
  };

  return (
    <div>
      <Link to="/">← 返回列表</Link>
      <h1>新建文章</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>标题</label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>
        <div>
          <label>作者</label>
          <input
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            required
          />
        </div>
        <div>
          <label>内容</label>
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
          />
        </div>
        {result.error && <p style={{ color: 'red' }}>提交失败：{result.error.message}</p>}
        <button type="submit" disabled={result.fetching}>
          {result.fetching ? '提交中...' : '发布文章'}
        </button>
      </form>
    </div>
  );
}
```

**Step 2: 在 App.jsx 中添加路由**

```jsx
import CreatePost from './pages/CreatePost';

// 在 Routes 内添加：
<Route path="/new" element={<CreatePost />} />
```

**Step 3: 验证**

点击"新建文章"，填写表单提交后应跳回列表页，列表中出现新文章。

**Step 4: Commit**

```bash
git add client/src/pages/CreatePost.jsx client/src/App.jsx
git commit -m "feat: 添加新建文章页（useMutation 基础用法）"
```

---

### Task 7: 在列表页添加删除功能（带缓存刷新）

**Files:**
- Modify: `client/src/pages/PostList.jsx`

**Step 1: 修改 PostList.jsx，添加删除按钮**

```jsx
import { useQuery, useMutation } from 'urql';
import { Link } from 'react-router-dom';

const POSTS_QUERY = `
  query GetPosts {
    posts { id title author createdAt }
  }
`;

const DELETE_POST_MUTATION = `
  mutation DeletePost($id: ID!) {
    deletePost(id: $id)
  }
`;

export default function PostList() {
  const [result, reexecuteQuery] = useQuery({ query: POSTS_QUERY });
  const [, deletePost] = useMutation(DELETE_POST_MUTATION);

  const { data, fetching, error } = result;

  const handleDelete = async (id) => {
    if (!confirm('确定删除这篇文章吗？')) return;
    await deletePost({ id });
    // 删除后手动刷新列表
    reexecuteQuery({ requestPolicy: 'network-only' });
  };

  if (fetching) return <p>加载中...</p>;
  if (error) return <p>出错了：{error.message}</p>;

  return (
    <div>
      <h1>博客文章列表</h1>
      <Link to="/new"><button>+ 新建文章</button></Link>
      <ul>
        {data.posts.map((post) => (
          <li key={post.id}>
            <Link to={`/post/${post.id}`}><h2>{post.title}</h2></Link>
            <p>作者：{post.author} · {post.createdAt}</p>
            <button onClick={() => handleDelete(post.id)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

**Step 2: 验证**

点击删除按钮，文章应从列表中消失。

**Step 3: Commit**

```bash
git add client/src/pages/PostList.jsx
git commit -m "feat: 添加删除文章功能（Mutation + 手动刷新）"
```

---

## 启动方式

```bash
# 方式一：分两个终端
node server/index.js       # 终端 1
cd client && npm run dev   # 终端 2

# 方式二：根目录一键启动（需先安装根目录依赖）
npm install && npm run dev
```

## 验证清单

- [ ] `http://localhost:4000` 能打开 Apollo Sandbox
- [ ] `http://localhost:5173` 显示文章列表
- [ ] 点击文章标题进入详情，能看到评论
- [ ] 点击"新建文章"，提交后返回列表且新文章出现
- [ ] 点击删除，文章从列表消失
