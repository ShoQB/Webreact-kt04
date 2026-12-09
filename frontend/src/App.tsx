import { useEffect } from "react";
import { useItemsStore } from "./store";

function App() {
  const { state, loadItems } = useItemsStore();

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Товары с FastAPI</h1>
      <button onClick={loadItems} disabled={state.status === "loading"}>
        {state.status === "loading" ? "Загрузка..." : "Обновить"}
      </button>

      {/* Загрузка */}
      {state.status === "loading" && (
        <p style={{ color: "blue" }}>⏳ Загрузка данных...</p>
      )}

      {/* Ошибка */}
      {state.status === "error" && (
        <p style={{ color: "red" }}>❌ Ошибка: {state.error}</p>
      )}

      {/* Успех – отображаем список */}
      {state.status === "success" && (
        <ul>
          {state.data.map((item) => (
            <li key={item.id}>
              {item.name} — {item.price.toLocaleString()} ₽
            </li>
          ))}
        </ul>
      )}

      {/* Начальное состояние (пока не было запроса) */}
      {state.status === "idle" && <p>Нажмите «Обновить», чтобы загрузить данные.</p>}
    </div>
  );
}

export default App;