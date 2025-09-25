import { useState, useEffect } from 'react';

export default function PostForm({ onSubmit, initialData }) {
  const [form, setForm] = useState(initialData || { title: '', author: '', content: '', tags: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => setForm(initialData || { title: '', author: '', content: '', tags: '' }), [initialData]);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function validate() {
    const e = {};
    if (!form.title || form.title.trim().length < 3) e.title = 'Title must be at least 3 characters';
    if (!form.author || form.author.trim().length < 2) e.author = 'Author required';
    if (!form.content || form.content.trim().length < 10) e.content = 'Content must be at least 10 characters';
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    const payload = { ...form, tags: form.tags ? form.tags.split(',').map(t=>t.trim()).filter(Boolean) : [] };
    onSubmit(payload);
  }

  return (
    <form onSubmit={handleSubmit} className="card card-body shadow-soft">
      <div className="mb-3 form-floating">
        <input name="title" value={form.title} onChange={handleChange} className={`form-control ${errors.title ? 'is-invalid' : ''}`} placeholder="Title"/>
        <label>Title</label>
        {errors.title && <div className="invalid-feedback">{errors.title}</div>}
      </div>
      <div className="mb-3 form-floating">
        <input name="author" value={form.author} onChange={handleChange} className={`form-control ${errors.author ? 'is-invalid' : ''}`} placeholder="Author"/>
        <label>Author</label>
        {errors.author && <div className="invalid-feedback">{errors.author}</div>}
      </div>
      <div className="mb-3 form-floating">
        <textarea name="content" value={form.content} onChange={handleChange} className={`form-control ${errors.content ? 'is-invalid' : ''}`} placeholder="Content" style={{height: '140px'}}></textarea>
        <label>Content</label>
        {errors.content && <div className="invalid-feedback">{errors.content}</div>}
      </div>
      <div className="mb-3 form-floating">
        <input name="tags" value={form.tags} onChange={handleChange} className="form-control" placeholder="tags"/>
        <label>Tags (comma separated)</label>
        <div className="form-text">e.g. react, bootstrap, ui</div>
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary btn-rounded">Save Post</button>
      </div>
    </form>
  );
}
