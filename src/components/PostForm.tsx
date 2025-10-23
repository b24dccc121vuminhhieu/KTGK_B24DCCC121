import { useState } from 'react';
import type { Post } from '../types';

export interface PostFormValues extends Omit<Post, 'id'> {}

interface Props {
  initial: PostFormValues;
  onSubmit: (values: PostFormValues) => void;
  onCancel: () => void;
  submitText: string;
}

export default function PostForm({
  initial,
  onSubmit,
  onCancel,
  submitText,
}: Props) {
  const [form, setForm] = useState(initial);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Tiêu đề" required />
      <input name="author" value={form.author} onChange={handleChange} placeholder="Tác giả" required />
      <input name="thumbnailUrl" value={form.thumbnailUrl} onChange={handleChange} placeholder="Ảnh minh hoạ URL" />
      <textarea name="content" value={form.content} onChange={handleChange} placeholder="Nội dung bài viết" required />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Danh mục" required />
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit">{submitText}</button>
        <button type="button" onClick={onCancel}>
          Huỷ
        </button>
      </div>
    </form>
  );
}
