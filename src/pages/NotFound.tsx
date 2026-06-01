import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container py-32 text-center">
      <p className="label">404 / Not found</p>
      <h1 className="font-display text-5xl md:text-7xl mt-4">
        This route hasn't shipped.
      </h1>
      <p className="text-muted mt-4 max-w-lg mx-auto">
        The page you're looking for doesn't exist — or hasn't been built yet.
      </p>
      <Link to="/" className="btn btn-primary mt-8 inline-flex">
        Back to home
      </Link>
    </div>
  );
}
