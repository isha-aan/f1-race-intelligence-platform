import { Link } from 'react-router-dom';

export function PageNotFound() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-white/70">
      <h2 className="text-3xl font-semibold text-white">Page not found</h2>
      <p className="mt-4 text-sm text-white/60">Return to the overview to continue exploring race intelligence.</p>
      <Link className="mt-6 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-xl" to="/overview">
        Go back
      </Link>
    </div>
  );
}
