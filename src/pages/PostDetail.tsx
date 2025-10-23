import { useParams, Link } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';

export default function PostDetail() {
  const { id } = useParams();
  const { posts } = usePosts();

  const post = posts.find(p => p.id === Number(id));
  if (!post) return <p>Không tìm thấy bài viết.</p>;

  return (
    <div>
      <img src={post.thumbnailUrl} alt={post.title} style={{ width: '100%', borderRadius: 8 }} />
      <h2>{post.title}</h2>
      <p><b>Tác giả:</b> {post.author}</p>
      <p>{post.content}</p>
      <Link to={`/posts/edit/${post.id}`}>✏️ Sửa bài viết</Link>
    </div>
  );
}
