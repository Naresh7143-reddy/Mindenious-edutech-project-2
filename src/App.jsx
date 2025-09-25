import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import useLocalStorage from './hooks/useLocalStorage';
import seed from './utils/seedPosts';
import PostList from './pages/PostList';
import PostCreate from './pages/PostCreate';
import PostView from './pages/PostView';
import PostEdit from './pages/PostEdit';

export default function App() {
  const [posts, setPosts] = useLocalStorage('posts', seed);

  function addPost(post) { setPosts(prev => [post, ...prev]); }
  function deletePost(id) { setPosts(prev => prev.filter(p => p.id !== id)); }
  function updatePost(id, updated) { setPosts(prev => prev.map(p => p.id === id ? updated : p)); }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<PostList posts={posts} deletePost={deletePost} />} />
        <Route path="/posts/new" element={<PostCreate addPost={addPost} />} />
        <Route path="/posts/:id" element={<PostView posts={posts} updatePost={updatePost} deletePost={deletePost} />} />
        <Route path="/posts/:id/edit" element={<PostEdit posts={posts} updatePost={updatePost} />} />
      </Routes>
    </>
  );
}
