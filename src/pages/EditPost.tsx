import { useNavigate, useParams } from 'react-router-dom';
import PostForm from '../components/PostForm';
import type {PostFormValues} from '../components/PostForm'
import { usePosts } from '../context/PostsContext';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, editPost } = usePosts();

  const post = posts.find(p => p.id === Number(id));
  if (!post) return <p>Không tìm thấy bài viết.</p>;

  const initial: PostFormValues = {
    title: post.title,
    author: post.author,
    thumbnailUrl: post.thumbnailUrl,
    content: post.content,
    category: post.category,
  };

  const handleSubmit = (values: PostFormValues) => {
    editPost({ ...post, ...values });
    alert('Cập nhật thành công!');
    navigate(`/posts/${post.id}`);
  };

  return (
    <div>
      <h2>Chỉnh sửa bài viết</h2>
      <PostForm
        initial={initial}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/posts/${post.id}`)}
        submitText="Cập nhật"
      />
    </div>
  );
}
