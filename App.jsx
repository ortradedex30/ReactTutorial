import { useEffect, useReducer } from "react";
import "./App.css";
import chef from "./images/chef.jpg";

function Header({ name, year }) {
  return (
    <header>
      <h1>{name}'s Kitchen</h1>
      <p>Copyright {year}</p>
      <p>dexter</p>
    </header>
  );
}

const items = [
  "Macorni and cheese",
  "Salmon with potatoes",
  "Tofu with Noodles",
];

const dishObjects = items.map((dish, i) => ({
  id: i,
  title: dish
}));

function Main({ dishes, openStatus, onStatus }) {
  return (
    <>
      <div>
        <button onClick={() => onStatus(true)}>
          i want to be open</button>
        <h2>Welcome to this nice restaurant! {""}
          {openStatus ? "Open" : "Closed"}
        </h2>
      </div>
      <main>
        <img src={chef} height={200} alt="A photo of a smiling chef owner" />
        <ul>
          {dishes.map((dish) => (
            <li key={dish.id} style={{ listStyleType: "none" }}>
              {dish.title}
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

function App() {
  const [status, toggle] = useReducer(
    (status) => !status, true
  );

  useEffect(() => {
    console.log(
      `The restaurant is ${status ? "open" : "closed"}.`
    );
  }, [status]);

  return (
    <div>
      <h1>The restaurant is currently {""}
        {status ? "open" : "closed"}. </h1>
      <button onClick={toggle}>
        {status ? "Close" : "Open"} Restaurant
      </button>
      <Header name="dexter" year={new Date().getFullYear()} />
      <Main
        dishes={dishObjects}
        openStatus={status}
        onStatus={toggle}
      />
    </div>
  );
}

export default App;