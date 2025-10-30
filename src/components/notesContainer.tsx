import { useMemo } from "react";
import { getActiveNotes } from "../utils/local-data.ts";
import NoteCard from "./noteCard.tsx";
import SearchComponent from "./searchComponent.tsx";
import { useSearchParams } from "react-router";

const NotesContainer = () => {
  const notes = getActiveNotes();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const handleSearchChange = (query: string) => {
    if (query) {
      setSearchParams({ search: query });
    } else {
      searchParams.delete("search");
      setSearchParams(searchParams);
    }
  };

  const filteredNotes = useMemo(() => {
    if (!notes) return [];

    return notes.filter((note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [notes, searchQuery]);

  return (
    <section className="p-2 md:p-4 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold my-5">My Notes</h2>
      <SearchComponent
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />

      <div className="grid grid-cols-1 gap-4 grid-flow-row md:grid-cols-2 lg:grid-cols-3">
        {notes.length === 0 && (
          <p className="text-gray-500 col-span-full">
            Tidak ada catatan aktif.
          </p>
        )}
        {notes.length > 0 && filteredNotes.length === 0 && (
          <p className="text-gray-500 col-span-full">
            Tidak ada catatan yang cocok dengan "{searchQuery}".
          </p>
        )}

        {filteredNotes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </section>
  );
};
export default NotesContainer;
