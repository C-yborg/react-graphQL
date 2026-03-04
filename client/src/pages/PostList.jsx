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
        {(data?.posts ?? []).map((post) => (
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
