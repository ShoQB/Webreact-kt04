import { create } from "zustand";
import type { Item } from "./types";
import { fetchItems } from "./api";

type ItemsState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: Item[] }
  | { status: "error"; error: string };

interface ItemsStore {
  state: ItemsState;
  loadItems: () => Promise<void>;
}

export const useItemsStore = create<ItemsStore>((set) => ({
  state: { status: "idle" }, 

  loadItems: async () => {
    set({ state: { status: "loading" } });

    try {
      const data = await fetchItems();
      set({ state: { status: "success", data } });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Неизвестная ошибка";
      set({ state: { status: "error", error: message } });
    }
  },
}));