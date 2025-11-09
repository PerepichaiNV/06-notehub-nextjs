"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchNotes, FetchNotesResponse } from "@/lib/api";
import NoteList from "@/components/NoteList/NoteList";
import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components/Pagination/Pagination";
import NoteForm from "@/components/NoteForm/NoteForm";

export default function NotesClient() {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState(""); // что вводим
  const [search, setSearch] = useState("");          
  const [showForm, setShowForm] = useState(false);

  
  useEffect(() => {
    const handler = setTimeout(() => setSearch(searchInput), 500);
    return () => clearTimeout(handler);
  }, [searchInput]);

  const { data, isLoading, error } = useQuery<FetchNotesResponse>({
    queryKey: ["notes", page, search],
    queryFn: () => fetchNotes(page, search),
    keepPreviousData: true,
  });

  if (isLoading) return <p>Loading, please wait...</p>;
  if (error || !data)
    return <p>Could not fetch the list of notes. {(error as Error).message}</p>;

  return (
    <>
      <SearchBox value={searchInput} onChange={setSearchInput} />
      <button onClick={() => setShowForm(true)}>Create Note</button>
      {showForm && <NoteForm onClose={() => setShowForm(false)} />}
      <NoteList notes={data.data || []} />
      {data.totalPages > 1 && (
        <Pagination
          totalPages={data.totalPages}
          currentPage={page}
          onPageChange={setPage}
        />
      )}
    </>
  );
}
