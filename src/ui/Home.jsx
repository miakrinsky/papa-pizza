import { useSelector } from 'react-redux';
import CreateUser from '../features/user/CreateUser';
import { Link } from 'react-router-dom';

function Home() {
  const username = useSelector((state) => state.user.username);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-12 text-center sm:py-16">
      <h1 className="mb-6 text-3xl font-semibold md:text-4xl">
        The best pizza.
        <br />
        <span className="from-basil-600 bg-gradient-to-r to-emerald-300 bg-clip-text text-transparent">
          Straight out of the oven, straight to you.
        </span>
      </h1>

      {username === '' ? (
        <CreateUser />
      ) : (
        <Link
          to="/menu"
          className="from-basil-600 mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r to-emerald-500/20 px-6 py-3 text-sm font-semibold text-white hover:from-green-500 hover:to-green-400/50 focus:outline-none focus:ring focus:ring-green-300 focus:ring-offset-2"
        >
          Continue ordering, {username}
        </Link>
      )}
    </div>
  );
}

export default Home;
