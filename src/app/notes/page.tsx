import NotesClient from "./NotesClient";

export const metadata = {
  title: "Notes",
  description: "Your personal notes",
};

export default function NotesPage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>My Notes</h1>
      <NotesClient />
    </main>
  );
}
