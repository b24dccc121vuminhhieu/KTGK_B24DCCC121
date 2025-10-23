import { Link } from 'react-router-dom';
import type { Post } from '../types';

interface Props {
  post: Post;
  deletePost: (id: number) => void;
}

export default function PostCard({ post, deletePost }: Props) {
  const handleDelete = () => {
    if (confirm('Bạn có chắc muốn xoá bài viết này?')) {
      deletePost(post.id);
      alert('Đã xoá bài viết.');
    }
  };

  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: 8,
        padding: 12,
        background: '#fff',
      }}
    >
      <img
        src={post.thumbnailUrl}
        alt={post.title}
        style={{ width: '100%', borderRadius: 6 }}
      />
      <h3>{post.title}</h3>
      <p style={{ color: '#555', fontSize: 14 }}>{post.author}</p>
      <p>{post.content.slice(0, 100)}...</p>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Link to={`/posts/${post.id}`}>Xem chi tiết</Link>
        <button onClick={handleDelete}>🗑️ Xoá</button>
      </div>
    </div>
  );
}
