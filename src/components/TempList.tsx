import { useMemo, useState } from 'react';
import { usePosts } from '../context/PostsContext';
import PostCard from './TempCard';

export default function PostList() {
  const { posts, deletePost } = usePosts();
  const [keyword, setKeyword] = useState('');

  const filtered = useMemo(() => {
    return posts.filter(p =>
      p.title.toLowerCase().includes(keyword.toLowerCase())
    );
  }, [keyword, posts]);

  return (
    <div>
      <input
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
        placeholder="Tìm kiếm bài viết..."
        style={{ width: '100%', padding: 8, marginBottom: 12 }}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '16px',
        }}
      >
        {filtered.map(p => (
          <PostCard key={p.id} post={p} deletePost={deletePost} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ marginTop: 8 }}>Không tìm thấy bài viết nào.</p>
      )}
    </div>
  );
}
