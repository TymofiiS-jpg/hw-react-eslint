import React, { useEffect, useState } from "react";

function ListItems() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");

  function addItem() {
    if (inputValue.trim() === "") return;
    setItems((prevItems) => [...prevItems, inputValue]);
    setInputValue("");
  }

  useEffect(() => {
    console.log("Компонент ListItems обновлен");
  }, [items]);

  return (
    <div style={styles.container}>
      <h2>Список элементов</h2>

      <div style={styles.inputContainer}>
        <input
          type="text"
          value={inputValue}
          placeholder="Введите элемент..."
          onChange={(e) => setInputValue(e.target.value)}
          style={styles.input}
        />

        <button onClick={addItem} style={styles.button}>
          Add item
        </button>
      </div>

      <ul style={styles.list}>
        {items.map((item, index) => (
          <li key={index} style={styles.listItem}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ListItems;

// STYLES
const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  inputContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    flex: 1,
  },
  button: {
    padding: "8px 16px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    backgroundColor: "#f4f4f4",
    marginBottom: "8px",
    padding: "8px",
    borderRadius: "4px",
  },
};
