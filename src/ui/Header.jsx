import { Link } from 'react-router-dom';
import SearchOrder from '../features/order/SearchOrder';
import Username from '../features/user/Username';

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-6">
        <Link to="/" className="font-semibold tracking-tight text-stone-800">
          PAPA PIZZA
        </Link>

        <div className="flex items-center gap-4">
          <SearchOrder />
          <Username />
        </div>
      </div>
    </header>
  );
}

export default Header;
