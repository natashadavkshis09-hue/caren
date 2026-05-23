import { useEffect, useState } from "react";
import Schedule from "./schedule";
import "./App.css";

function App() {

  const [price, setPrice] = useState(null);
  const [currency, setCurrency] = useState("bitcoin");
  const [days, setDays] = useState(1);

  useEffect(() => {

    fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${currency}&vs_currencies=usd`
    )
      .then(r => r.json())
      .then(data => {
        setPrice(data[currency].usd);
      });

  }, [currency]);

  return (
    <div className="h-screen flex justify-center items-center bg-slate-900 text-white">

      <div className="bg-slate-800 p-6 rounded-xl text-center">

        <h1 className="text-3xl mb-4">
          Crypto Price
        </h1>

        <select
          value={currency}
          onChange={(e)=>setCurrency(e.target.value)}
          className="bg-slate-700 p-2 rounded mr-3"
        >
          <option value="bitcoin">Bitcoin</option>
          <option value="ethereum">Ethereum</option>
        </select>

        <select
          value={days}
          onChange={(e)=>setDays(e.target.value)}
          className="bg-slate-700 p-2 rounded"
        >
          <option value="1">1 Day</option>
          <option value="7">7 Days</option>
          <option value="30">30 Days</option>
        </select>

        <h2 className="text-2xl mt-4">
          {price} USD
        </h2>

        <Schedule
          currency={currency}
          days={days}
        />

      </div>

    </div>
  );
}

export default App;