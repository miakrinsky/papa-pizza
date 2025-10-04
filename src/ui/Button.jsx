import { Link } from 'react-router-dom';

function Button({ children, disabled, to, type, onClick }) {
  const base =
    'text-sm bg-basil-600/70 uppercase font-semibold text-stone-800  inline-block tracking-wide rounded-full hover:bg-green-400/30 transition-colors duration-300 focus:outline-none focus:ring focus:ring-green-300 focus:ring-offset-2 disabled:cursor-not-allowed';
  const styles = {
    primary: base + ' py-3 px-4 md:px-6 sm:py-4',
    small: base + ' py-2 px-4 md:px-5 md:py-2.5 text-xs',
    round: base + ' py-1 px-2.5 md:px-3.5 md:py-2 text-sm',
    secondary:
      'text-sm uppercase font-semibold text-stone-500  inline-block tracking-wide rounded-full hover:bg-stone-700 transition-colors duration-300 focus:outline-none focus:ring focus:ring-stone-200 focus:ring-offset-2 disabled:cursor-not-allowed border-2 border-stone-300 py-2.5 px-4 md:px-6 sm:py-3.5',
  };

  if (to) {
    return (
      <Link to={to} className={styles[type]}>
        {children}
      </Link>
    );
  }
  if (onClick)
    return (
      <button
        onClick={onClick}
        type={type}
        disabled={disabled}
        className={styles[type]}
      >
        {children}
      </button>
    );
  return (
    <button type={type} disabled={disabled} className={styles[type]}>
      {children}
    </button>
  );
}

export default Button;
