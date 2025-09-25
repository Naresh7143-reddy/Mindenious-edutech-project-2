import PostForm from '../components/PostForm';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

export default function PostCreate({ addPost }) {
  const navigate = useNavigate();
  function handleSubmit(data) {
    const now = new Date().toISOString();
    addPost({
      ...data,
      id: uuidv4(),
      createdAt: now,
      updatedAt: now
    });
    navigate('/');
  }
  return (
    <div className="container mt-4 centered-max">
      <h2>New Post</h2>
      <div className="row justify-content-center mt-3">
        <div className="col-12 col-md-10 col-lg-8">
          <PostForm onSubmit={handleSubmit} initialData={{}} />
        </div>
      </div>
    </div>
  );
}
