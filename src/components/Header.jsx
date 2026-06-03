import { Link } from "react-router";

export default function Header() {
  return (
    <header className="bg-cyan-300 px-4 py-2 flex justify-between text-center">
      <div className="flex gap-2">
        <Link to="/">Logo</Link>
        <div className="flex flex-col text-left">
          <p>Note example</p>
          <p>name</p>
        </div>
      </div>
      <div className="flex gap-2">
        <Link>Topics</Link>
        <Link>New</Link>
        <Link>Signout</Link>
      </div>
    </header>
  );
}
