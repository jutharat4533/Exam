import { useState } from "react";
import { Link } from "react-router";
// import { useCreateNotes } from "../hooks/useNotes";

export default function TodoForm() {
  const [title, setTitle] = useState("");
  //   const create = useCreateNotes();
  //   const navigate = useNavigate();
  //   const handleSubmit = (e) => {
  //     e.preventDefault();
  //     if (title.trim() === "") return;

  //     create.mutate({ title });
  //     navigate("/");
  //   };
  return (
    <div className="border rounded-lg px-4 py-2">
      <div>
        <p>Note content</p>
        <p>Use a clear title and add the detail you want to keep.</p>
      </div>
      <div>
        <p>title (หัวข้อ) *</p>
        <input type="text" className="border rounded-lg" />
      </div>
      <div>
        <p>content (เนื้อหา) *</p>
        <input type="text" className="border rounded-lg " />
      </div>
      <br />
      <div className="flex justify-between">
        <Link to="/" className="bg-blue-300 border rounded-lg">
          Back
        </Link>
        <button
          disabled={title.trim() === ""}
          className="bg-blue-300 border rounded-lg disabled:opacity-50 "
        >
          Create note
        </button>
      </div>
    </div>
  );
}
