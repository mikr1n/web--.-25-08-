import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";

const emptyForm = { name: "", price: "", quantity: "" };
const numberFormat = new Intl.NumberFormat("ru-RU");

function splitPrice(kopecks) {
  return [Math.floor(kopecks / 100), String(kopecks % 100).padStart(2, "0")];
}

function formatPrice(kopecks) {
  const [rubles, change] = splitPrice(kopecks);
  return numberFormat.format(rubles) + "," + change + " ₽";
}

function readPrice(value) {
  const normalized = value.trim().replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return 0;

  const [rubles, change = ""] = normalized.split(".");
  return Number(rubles) * 100 + Number(change.padEnd(2, "0"));
}

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const nameInput = useRef(null);
  const nextId = useRef(1);
  const total = products.reduce((sum, product) => sum + product.price * product.quantity, 0);

  function changeField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  }

  function submitProduct(event) {
    event.preventDefault();
    const name = form.name.trim();
    const price = readPrice(form.price);
    const quantity = Number(form.quantity);

    if (!name) {
      setError("Введите название покупки.");
      return;
    }
    if (!Number.isSafeInteger(price) || price <= 0) {
      setError("Введите цену больше нуля с точностью до двух знаков после запятой.");
      return;
    }
    if (!Number.isSafeInteger(quantity) || quantity <= 0) {
      setError("Количество должно быть целым числом больше нуля.");
      return;
    }

    const oldProduct = products.find((product) => product.id === editingId);
    const oldSum = oldProduct ? oldProduct.price * oldProduct.quantity : 0;
    if (!Number.isSafeInteger(total - oldSum + price * quantity)) {
      setError("Введите меньшую цену или количество.");
      return;
    }

    const id = editingId ?? nextId.current++;
    const product = { id, name, price, quantity };
    if (editingId === null) {
      setProducts((current) => [...current, product]);
    } else {
      setProducts((current) => current.map((item) => item.id === id ? product : item));
    }

    resetForm();
    nameInput.current.focus();
  }

  function editProduct(product) {
    const [rubles, change] = splitPrice(product.price);
    setForm({
      name: product.name,
      price: rubles + "." + change,
      quantity: String(product.quantity),
    });
    setEditingId(product.id);
    setError("");
    nameInput.current.focus();
  }

  function deleteProduct(id) {
    setProducts((current) => current.filter((product) => product.id !== id));
    if (id === editingId) resetForm();
  }

  return (
    <main>
      <h1>Калькулятор продуктов</h1>
      <form onSubmit={submitProduct} noValidate aria-labelledby="purchase-form-title">
        <h2 id="purchase-form-title">
          {editingId === null ? "Новая покупка" : "Редактирование покупки"}
        </h2>
        <div className="fields">
          <label>
            Название
            <input ref={nameInput} name="name" value={form.name} onChange={changeField} required />
          </label>
          <label>
            Цена за единицу, ₽
            <input name="price" inputMode="decimal" value={form.price} onChange={changeField} required />
          </label>
          <label>
            Количество
            <input type="number" name="quantity" min="1" step="1"
              value={form.quantity} onChange={changeField} required />
          </label>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button type="submit">{editingId === null ? "Добавить" : "Сохранить"}</button>
          {editingId !== null && <button type="button" onClick={resetForm}>Отмена</button>}
        </div>
      </form>

      <div className="table-box">
        <table aria-label="Список покупок">
          <thead>
            <tr>
              <th scope="col">Название</th>
              <th scope="col">Цена за единицу</th>
              <th scope="col">Количество</th>
              <th scope="col">Сумма</th>
              <th scope="col">Действия</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 && <tr><td colSpan="5">Покупок пока нет.</td></tr>}
            {products.map((product) => (
              <tr key={product.id}
                className={editingId === product.id ? "editing" : undefined}
                onDoubleClick={(event) => {
                  if (!event.target.closest("button")) editProduct(product);
                }}>
                <td>{product.name}</td>
                <td className="number">{formatPrice(product.price)}</td>
                <td>{product.quantity}</td>
                <td className="number">{formatPrice(product.price * product.quantity)}</td>
                <td>
                  <div className="actions">
                    <button type="button" onClick={() => editProduct(product)}>Редактировать</button>
                    <button type="button" onClick={() => deleteProduct(product.id)}>Удалить</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="total" aria-live="polite"><strong>Итого</strong> {formatPrice(total)}</p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
