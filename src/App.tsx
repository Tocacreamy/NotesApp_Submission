import NoteCard from "./components/noteCard.tsx";
import { Route, Routes } from "react-router";
import MainLayout from "./layouts/mainLayout.tsx";
import AddNote from "./components/addNote.tsx";
import ArchiveNote from "./components/archiveNote.tsx";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<NoteCard />} />
        <Route path="/add" element={<AddNote />} />
        <Route path="/archive" element={<ArchiveNote />} />
      </Route>
    </Routes>
  );
}

export default App;
