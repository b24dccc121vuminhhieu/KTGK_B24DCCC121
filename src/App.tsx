import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';
import PostDetail from './pages/PostDetail';
import { PostsProvider } from './context/PostsContext';

export default function App() {
  return (
    <PostsProvider>
      <BrowserRouter>
        <Navbar />
        <div style={{ padding: 16 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreatePost />} />
            <Route path="/posts/edit/:id" element={<EditPost />} />
            <Route path="/posts/:id" element={<PostDetail />} />
          </Routes>
        </div>
      </BrowserRouter>
    </PostsProvider>
  );
}
