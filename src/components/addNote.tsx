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
    <div className="p-4 md:p-8 max-w-3xl mx-auto container">
      <h1 className="text-2xl font-bold mb-4 text-slate-600">Tambah Catatan</h1>
      <form
        onSubmit={submitNote()}
        className="flex flex-col gap-5 bg-white p-6 shadow-lg rounded-lg max-w-3xl mx-auto"
      >
        <input
          type="text"
          placeholder="Judul Catatan"
          name="title"
          className="w-full p-3 bg-gray-50 border border-gray-300 rounded-md
               placeholder-gray-400
               focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent
               transition-colors duration-200"
        />

        <textarea
          placeholder="Tulis catatan Anda di sini..."
          name="body"
          className="w-full p-3 bg-gray-50 border border-gray-300 rounded-md
               placeholder-gray-400
               focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent
               transition-colors duration-200"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-slate-500 text-white font-semibold p-3 rounded-md
               hover:bg-slate-600 
               focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2
               transition-colors duration-200"
        >
          Tambah Catatan
        </button>
      </form>
    </div>
  );
};

export default AddNote;
