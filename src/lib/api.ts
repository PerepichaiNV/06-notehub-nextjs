import axios from "axios";
import { Note } from "@/types/note";

const API_BASE = "https://notehub-public.goit.study/api";
const token = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

if (!token) {
  throw new Error("Missing NEXT_PUBLIC_NOTEHUB_TOKEN in environment variables");
}

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export interface FetchNotesResponse {
  data: Note[];
  page: number;
  perPage: number;
  totalPages: number;
}

export const fetchNotes = async (
  page: number,
  search?: string
): Promise<FetchNotesResponse> => {
  const params: Record<string, string | number> = { page, perPage: 12 };
  if (search) params.search = search;

  const resp = await client.get("/notes", { params });

  const notesData = Array.isArray(resp.data.data) ? resp.data.data : [];

  return {
    data: notesData,
    page: resp.data.page ?? page,
    perPage: resp.data.perPage ?? 12,
    totalPages: resp.data.totalPages ?? 1,
  };
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const resp = await client.get<Note>(`/notes/${id}`);
  return resp.data;
};

export const createNote = async (note: {
  title: string;
  content: string;
  tag: string;
}): Promise<Note> => {
  const resp = await client.post("/notes", note);
  return resp.data;
};

export const deleteNote = async (id: string): Promise<{ id: string }> => {
  const resp = await client.delete<{ id: string }>(`/notes/${id}`);
  return resp.data;
};
