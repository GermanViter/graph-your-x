import "./ErrorBoundary.css";
import { useRouteError } from "react-router-dom";

export default function ErrorBoundary() {
  const error = useRouteError();
  const message = error instanceof Error ? error.message :
    error && typeof error === 'object' && 'statusText' in error ? String(error.statusText) : 'Unknown error';
  console.error(error);

  return (
    <div className="error-state">
      <h2>This page could not load</h2>
      <p>Reload the page to try again. If it keeps happening, the error below helps us find the cause.</p>
      <pre>
        {message}
      </pre>
    </div>
  );
}