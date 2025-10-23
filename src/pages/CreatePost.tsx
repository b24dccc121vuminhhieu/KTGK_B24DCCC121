import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import type {PostFormValues} from '../components/PostForm' ;
import { usePosts } from '../context/PostsContext';

const initial: PostFormValues = {
  title: '',
  author: '',
  thumbnailUrl: '',
  content: '',
  category: 'Công nghệ',
};

export default function CreatePost() {
  const navigate = useNavigate();
  const { addPost } = usePosts();

  const handleSubmit = (values: PostFormValues) => {
    addPost(values);
    alert('Đăng bài thành công!');
    navigate('/');
  };

  return (
    <div>
      <h2>Tạo bài viết mới</h2>
      <PostForm
        initial={initial}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
        submitText="Đăng bài"
      />
    </div>
  );
}
