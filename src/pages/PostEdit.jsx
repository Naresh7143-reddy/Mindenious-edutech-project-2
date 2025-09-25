import PostForm from '../components/PostForm';
import { useParams, useNavigate } from 'react-router-dom';

export default function PostEdit({ posts, updatePost }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === id);
  if (!post) return <div className="container mt-4"><div className="alert alert-warning">Post not found</div></div>;

  function handleSubmit(data) {
    updatePost(id, { ...post, ...data, updatedAt: new Date().toISOString() });
    navigate(`/posts/${id}`);
  }

  return (
    <div className="container mt-4 centered-max">
      <h2>Edit Post</h2>
      <div className="row justify-content-center mt-3">
        <div className="col-12 col-md-10 col-lg-8">
          <PostForm onSubmit={handleSubmit} initialData={{
            title: post.title, author: post.author, content: post.content, tags: post.tags.join(', ')
          }} />
        </div>
      </div>
    </div>
  );
}
