import { Link } from "react-router";

export default function List() {
  // id, title, completed
  //   const deleteNote = useDeleteNotes();
  //   const updateNote = useUpdateNotes();

  return (
    <div className="px-4 py-2 flex justify-between border rounded">
      <div>
        <div>Note</div>
        <div>Test</div>
        <div>test</div>
        <div>Updated: {new Date().toLocaleDateString()}</div>
      </div>
      <div className="flex gap-2">
        <Link to="create" className="hover:text-red-700">
          Edit
        </Link>
        <Link to="" className="hover:text-red-700">
          Delete
        </Link>
      </div>
    </div>
  );
}
