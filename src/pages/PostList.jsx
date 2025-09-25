import PostCard from '../components/PostCard';
import { useState } from 'react';

export default function PostList({ posts, deletePost }) {
  const [query, setQuery] = useState('');
  const [authorFilter, setAuthorFilter] = useState('');

  const authors = Array.from(new Set(posts.map(p => p.author))).filter(Boolean);

  const filtered = posts.filter(p => 
    p.title.toLowerCase().includes(query.toLowerCase()) &&
    (authorFilter ? p.author === authorFilter : true)
  );

  return (
    <div className="container mt-4 centered-max">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">All Posts</h2>
        <div className="d-none d-md-flex align-items-center">
          <input className="form-control me-2" style={{width:220}} placeholder="Search title..." value={query} onChange={e=>setQuery(e.target.value)}/>
          <select className="form-select" style={{width:160}} value={authorFilter} onChange={e=>setAuthorFilter(e.target.value)}>
            <option value="">All authors</option>
            {authors.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
      </div>

      {/* mobile filters */}
      <div className="d-md-none mb-3">
        <input className="form-control mb-2" placeholder="Search title..." value={query} onChange={e=>setQuery(e.target.value)}/>
        <select className="form-select" value={authorFilter} onChange={e=>setAuthorFilter(e.target.value)}>
          <option value="">All authors</option>
          {authors.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>

      <div className="row">
        {filtered.length === 0 && <div className="col-12"><div className="alert alert-info">No posts found.</div></div>}
        {filtered.map(p => (
          <div className="col-12 col-md-6 col-lg-4 mb-3" key={p.id}>
            <PostCard post={p} onDelete={deletePost} />
          </div>
        ))}
      </div>
    </div>
  );
}
