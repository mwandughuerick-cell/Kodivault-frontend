import { Link } from "react-router-dom";
import Card from "../components/Card";

function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-xl items-center justify-center">
      <Card className="w-full text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-300">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Page not found</h1>
        <p className="mt-4 text-sm text-slate-400">
          The page you requested does not exist in this frontend demo.
        </p>
        <Link to="/" className="btn-primary mt-6">
          Return Home
        </Link>
      </Card>
    </div>
  );
}

export default NotFoundPage;
