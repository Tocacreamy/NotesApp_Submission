import NotesContainer from "./components/notesContainer.tsx";
import { Route, Routes } from "react-router";
import MainLayout from "./layouts/mainLayout.tsx";
import AddNote from "./components/addNote.tsx";
import ArchiveNote from "./components/archivedNotesContainer.tsx";
import DetailNote from "./components/detailNote.tsx";
import NotFoundPage from "./components/notFoundPage.tsx";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<NotesContainer />} />
        <Route path="/notes/:id" element={<DetailNote />} />
        <Route path="/add" element={<AddNote />} />
        <Route path="/archive" element={<ArchiveNote />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
