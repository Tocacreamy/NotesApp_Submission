import { getActiveNotes } from "../utils/local-data.ts";
import NoteCard from "./noteCard.tsx";

const NotesContainer = () => {
  const notes = getActiveNotes();

  return (
    <section className="p-2 md:p-4  max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold my-5">My Notes</h2>

      <div className="grid grid-cols-1 gap-4  grid-flow-row md:grid-cols-2 lg:grid-cols-3">
        {notes.length === 0 && (
          <p className="text-gray-500">No active notes found.</p>
        )}
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </section>
  );
};
export default NotesContainer;
