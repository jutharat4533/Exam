import List from "../components/List";
import Notes from "../components/Notes";
import Topic from "../components/Topic";

export default function HomePage() {
  return (
    <div className="px-4 py-2">
      <div>
        <Topic />
        <br />
        <Notes />
        <br />
        <List />
      </div>
    </div>
  );
}
