import { Link, useLocation } from 'react-router-dom';

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) return null;

  return (
    <div className="py-4 px-6 md:px-10 bg-background text-foreground/60 text-[10px] font-mono uppercase tracking-[0.2em]">
      <Link to="/" className="hover:text-gold transition-colors">Home</Link>
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const label = value.replace(/-/g, ' ');

        return (
          <span key={to}>
            <span className="mx-2">/</span>
            {last ? (
              <span className="text-foreground">{label}</span>
            ) : (
              <Link to={to} className="hover:text-gold transition-colors">
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </div>
  );
}
