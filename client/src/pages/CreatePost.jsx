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
