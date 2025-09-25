import { useParams, Link, useNavigate } from 'react-router-dom';

export default function PostView({ posts, updatePost, deletePost }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === id);
  if (!post) return <div className="container mt-4"><div className="alert alert-warning">Post not found</div></div>;

  function handleDelete() {
    if (confirm('Delete this post?')) {
      deletePost(id);
      navigate('/');
    }
  }

  return (
    <div className="container mt-4 centered-max">
      <div className="card shadow-soft">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h2 className="mb-0">{post.title}</h2>
            <small className="small-muted">{new Date(post.createdAt).toLocaleString()}</small>
          </div>
          <p className="small-muted">By {post.author} • Updated: {new Date(post.updatedAt).toLocaleString()}</p>
          <div className="mb-3">{post.tags && post.tags.map(t => <span key={t} className="badge-tag">{t}</span>)}</div>
          <div style={{whiteSpace:'pre-wrap'}}>{post.content}</div>
          <div className="mt-4 d-flex gap-2">
            <Link to={`/posts/${post.id}/edit`} className="btn btn-outline-secondary btn-rounded">Edit</Link>
            <button className="btn btn-danger btn-rounded ms-auto" onClick={handleDelete}>Delete</button>
            <Link to="/" className="btn btn-link">Back to list</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
