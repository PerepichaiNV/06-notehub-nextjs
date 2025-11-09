export type Note = {
  id: string;
  title: string;
  content: string;
};

const notes: Note[] = [
  { id: "1", title: "First Note", content: "Content of the first note." },
  { id: "2", title: "Second Note", content: "Content of the second note." },
];

export async function getNotes(): Promise<Note[]> {
  return new Promise((resolve) => setTimeout(() => resolve(notes), 300));
}

export async function getNoteById(id: string): Promise<Note | undefined> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(notes.find((n) => n.id === id)), 300)
  );
}
