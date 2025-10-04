import { useState } from 'react';
import Button from '../../ui/Button';
import { useDispatch } from 'react-redux';
import { updateName } from './userSlice';
import { useNavigate } from 'react-router-dom';

function CreateUser() {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!username) return;
    dispatch(updateName(username));
    navigate('/menu');
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-md">
        <p className="mb-4 text-sm text-stone-600 md:text-base">
          Welcome! Please start by telling us your name:
        </p>

        <input
          className="input mb-4 w-full"
          type="text"
          placeholder="Your full name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {username !== '' && <Button type="primary">Start ordering</Button>}
      </div>
    </form>
  );
}

export default CreateUser;
