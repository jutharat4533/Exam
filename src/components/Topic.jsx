import { Link } from "react-router";

export default function Topic() {
  return (
    <div className="flex justify-between">
      <div>
        <p className="text-sm text-bold">Writing workspace</p>
        <p className="text-bold">Capture ideas. Keep the details close.</p>
        <p className="text-sm">
          A focused notes shelf for quick thoughts and longer references.
        </p>
      </div>
      <div>
        <Link to="create">📝</Link>
      </div>
    </div>
  );
}
