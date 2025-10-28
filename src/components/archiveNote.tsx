import { getAllNotes } from "../utils/local-data";
import { formatDate } from "../utils";

const NoteCard = () => {
  const notes = getAllNotes();

  return (
    <div className="grid grid-cols-1 gap-4 p-4 grid-flow-row md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
      {notes
        .filter((note) => note.archived)
        .map((note) => (
          <div
            key={note.id}
            className="p-4 border rounded-md shadow-sm min-h-60"
          >
            <h2 className="text-2xl font-bold">{note.title}</h2>
            <p className="text-sm text-gray-500">
              {formatDate(new Date(note.createdAt))}
            </p>
            <p>{note.body}</p>
          </div>
        ))}
    </div>
  );
};

export default NoteCard;
