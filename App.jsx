import { useState, useEffect } from "react";

const COMPANY_NAME = "ZapFood Delivery";

const restaurants = [
  {
    id: 1,
    name: "Burger House",
    category: "Lanches",
    rating: 4.8,
    menu: [
      { id: 1, name: "X-Burger", price: 20, img: "https://picsum.photos/200?1" },
      { id: 2, name: "Batata frita", price: 10, img: "https://picsum.photos/200?2" },
    ],
  },
  {
    id: 2,
    name: "Pizza Top",
    category: "Pizza",
    rating: 4.6,
    menu: [
      { id: 3, name: "Pizza Calabresa", price: 35, img: "https://picsum.photos/200?3" },
      { id: 4, name: "Pizza Frango", price: 38, img: "https://picsum.photos/200?4" },
    ],
  },
];

export default function App() {
  const [screen, setScreen] = useState("home");
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);
  const [status, setStatus] = useState("preparando");

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  useEffect(() => {
    if (screen === "tracking") {
      setTimeout(() => setStatus("preparando"), 1000);
      setTimeout(() => setStatus("saiu para entrega"), 4000);
      setTimeout(() => setStatus("entregue ✅"), 8000);
    }
  }, [screen]);

  if (screen === "tracking") {
    return (
      <div>
        <h1>Rastreamento</h1>
        <p>Status: {status}</p>
        <button onClick={() => setScreen("home")}>Voltar</button>
      </div>
    );
  }

  if (screen === "payment") {
    return (
      <div>
        <h1>Pagamento</h1>
        <p>Total: R$ {total}</p>
        <button
          onClick={() => {
            setCart([]);
            setScreen("tracking");
          }}
        >
          Confirmar
        </button>
      </div>
    );
  }

  if (screen === "menu") {
    return (
      <div>
        <h1>{selected.name}</h1>

        {selected.menu.map((item) => (
          <div key={item.id}>
            <img src={item.img} width="100" />
            <p>{item.name}</p>
            <p>R$ {item.price}</p>
            <button onClick={() => addToCart(item)}>Adicionar</button>
          </div>
        ))}

        <p>Total: R$ {total}</p>
        <button onClick={() => setScreen("payment")}>Finalizar</button>
      </div>
    );
  }

  return (
    <div>
      <h1>{COMPANY_NAME} 🚀</h1>

      {restaurants.map((r) => (
        <div key={r.id}>
          <h2>{r.name}</h2>
          <p>{r.category}</p>
          <button
            onClick={() => {
              setSelected(r);
              setScreen("menu");
            }}
          >
            Ver menu
          </button>
        </div>
      ))}
    </div>
  );
}
