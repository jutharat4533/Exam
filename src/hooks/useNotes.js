import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createNotes, deleteNotes, getNotes, updateNotes } from "../api/setApi";

export function useNotes() {
  return useQuery({
    queryKey: ["title"],
    queryFn: getNotes,
    staleTime: 10000,
  });
}

export function useCreateNotes() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createNotes,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["title"] }),
  });
}

export function useDeleteNotes() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteNotes,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["title"] }),
  });
}

export function useUpdateNotes() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateNotes,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["title"] }),
  });
}
