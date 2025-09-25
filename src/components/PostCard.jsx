import { Link } from 'react-router-dom';

export default function PostCard({ post, onDelete }) {
  return (
    <div className="card shadow-soft h-100">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="mb-0">{post.title}</h5>
          <small className="small-muted">{new Date(post.createdAt).toLocaleDateString()}</small>
        </div>
        <p className="post-excerpt flex-grow-1">{post.content.slice(0,140)}{post.content.length>140 ? '...' : ''}</p>
        <div className="mt-3">
          {post.tags && post.tags.map(t => <span key={t} className="badge-tag">{t}</span>)}
        </div>
        <div className="mt-3 d-flex gap-2">
          <Link to={`/posts/${post.id}`} className="btn btn-sm btn-primary btn-rounded">View</Link>
          <Link to={`/posts/${post.id}/edit`} className="btn btn-sm btn-outline-secondary btn-rounded">Edit</Link>
          <button onClick={() => onDelete(post.id)} className="btn btn-sm btn-danger btn-rounded ms-auto">Delete</button>
        </div>
      </div>
    </div>
  );
}
