import type { Post } from '../types';

export const samplePosts: Post[] = [
  {
    id: 1,
    title: 'Giới thiệu React',
    author: 'Hiếu Vũ',
    thumbnailUrl: 'https://picsum.photos/400/200?random=1',
    content: 'React là thư viện JavaScript phổ biến dùng để xây dựng giao diện người dùng.',
    category: 'Công nghệ',
  },
  {
    id: 2,
    title: 'TypeScript cơ bản',
    author: 'Hiếu Vũ',
    thumbnailUrl: 'https://picsum.photos/400/200?random=2',
    content: 'TypeScript giúp viết code an toàn hơn nhờ kiểu dữ liệu tường minh.',
    category: 'Lập trình',
  },
];
