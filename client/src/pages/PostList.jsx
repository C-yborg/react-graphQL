import { useQuery, useMutation } from 'urql';
import { Link } from 'react-router-dom';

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

const DELETE_POST_MUTATION = `
  mutation DeletePost($id: ID!) {
    deletePost(id: $id)
  }
`;

export default function PostList() {
  // reexecuteQuery 用于手动刷新列表
  const [result, reexecuteQuery] = useQuery({ query: POSTS_QUERY });
  const [, deletePost] = useMutation(DELETE_POST_MUTATION);

  const { data, fetching, error } = result;

  const handleDelete = async (id) => {
    // eslint-disable-next-line no-alert
    if (!window.confirm('确定删除这篇文章吗？')) return;
    const { error } = await deletePost({ id });
    if (error) {
      // eslint-disable-next-line no-alert
      window.alert(`删除失败：${error.message}`);
      return;
    }
    // 删除后强制从网络重新获取列表（跳过 urql 缓存）
    reexecuteQuery({ requestPolicy: 'network-only' });
  };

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
            <button onClick={() => handleDelete(post.id)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
