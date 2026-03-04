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
  if (!data?.post) return <p>文章不存在</p>;

  const { post } = data;
  const comments = post.comments ?? [];

  return (
    <div>
      <Link to="/">← 返回列表</Link>
      <h1>{post.title}</h1>
      <p>作者：{post.author} · {post.createdAt}</p>
      <p>{post.content}</p>

      <h2>评论（{comments.length}）</h2>
      {comments.length === 0 && <p>暂无评论</p>}
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <strong>{c.author}：</strong>{c.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
