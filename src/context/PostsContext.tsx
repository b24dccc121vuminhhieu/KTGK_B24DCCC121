import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Post } from '../types';
import { samplePosts } from '../data/samplePosts';

interface PostsContextType {
  posts: Post[];
  addPost: (post: Omit<Post, 'id'>) => void;
  editPost: (updated: Post) => void;
  deletePost: (id: number) => void;
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export const PostsProvider = ({ children }: { children: ReactNode }) => {
  const [posts, setPosts] = useState<Post[]>(samplePosts);

  const addPost = (post: Omit<Post, 'id'>) => {
    const newPost: Post = { ...post, id: Date.now() };
    setPosts(prev => [...prev, newPost]);
  };

  const editPost = (updated: Post) => {
    setPosts(prev => prev.map(p => (p.id === updated.id ? updated : p)));
  };

  const deletePost = (id: number) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <PostsContext.Provider value={{ posts, addPost, editPost, deletePost }}>
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error('usePosts must be used within PostsProvider');
  return ctx;
};
