import { Link } from "react-router";

export default function Notes() {
  return (
    <div className="flex justify-between">
      <div>
        <p className="text-sm text-bold  text-green-950">Token CRUD example</p>
        <p className="text-bold">Notes</p>
        <p className="text-sm">Search, create, update, and delete notes.</p>
      </div>
      <div>
        <Link to="create">Create note</Link>
      </div>
    </div>
  );
}
