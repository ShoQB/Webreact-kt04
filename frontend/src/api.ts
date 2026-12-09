import axios from "axios";
import type { Item } from "./types";

export const api = axios.create({
  baseURL: "http://localhost:8000",
});

export const fetchItems = async (): Promise<Item[]> => {
  const response = await api.get<Item[]>("/api/items");
  return response.data;
};