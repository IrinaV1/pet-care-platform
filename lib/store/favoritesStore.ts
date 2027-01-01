import { create } from "zustand";

interface FavoritesState {
  favoriteNotices: string[];
  setFavorites: (noticeIds: string[]) => void;
  addFavorite: (noticeId: string) => void;
  removeFavorite: (noticeId: string) => void;
  isFavorite: (noticeId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteNotices: [],
  setFavorites: (noticeIds) =>
    set({ favoriteNotices: [...new Set(noticeIds)] }),

  addFavorite: (noticeId) =>
    set((state) => ({
      favoriteNotices: state.favoriteNotices.includes(noticeId)
        ? state.favoriteNotices
        : [...state.favoriteNotices, noticeId],
    })),
  removeFavorite: (noticeId) =>
    set((state) => ({
      favoriteNotices: state.favoriteNotices.filter((id) => id !== noticeId),
    })),
  isFavorite: (noticeId) => get().favoriteNotices.includes(noticeId),
}));
