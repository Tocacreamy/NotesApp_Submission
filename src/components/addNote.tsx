import { addNote as addNoteUtil } from "../utils/local-data";
import type { Note } from "../utils/schema";
import { useNavigate } from "react-router";

const AddNote = () => {
  const navigate = useNavigate();
  const submitNote = () => (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get("title") as string;
    const body = formData.get("body") as string;
    addNoteUtil({ title, body } as Note);
    navigate("/");
  };

  return (
    <form onSubmit={submitNote()} className="flex flex-col gap-4 p-4 max-w-3xl mx-auto">
      <input type="text" placeholder="Title" name="title" className="border p-2"/>
      <textarea placeholder="Body" name="body" className="border p-2"></textarea>
      <button type="submit" className="bg-blue-500 text-white p-2 hover:bg-blue-700">Add Note</button>
    </form>
  );
};

export default AddNote;
