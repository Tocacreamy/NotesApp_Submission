import { formatDate } from "../utils";
import type { Note } from "../utils/schema";
import { Link } from "react-router";
const NoteCard = ({ note }: { note: Note }) => {
  return (
    <Link
      to={`/notes/${note.id}`}
      className="p-4 border rounded-md shadow-sm min-h-60 flex flex-col justify-between"
    >
      <div>
        <h2 className="text-2xl font-bold">{note.title}</h2>
        <p className="text-sm text-gray-500">
          {formatDate(new Date(note.createdAt))}
        </p>
        <p className="mt-2">{note.body}</p>
      </div>
    </Link>
  );
};

export default NoteCard;
