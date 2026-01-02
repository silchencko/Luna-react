import React, {useEffect, useState} from "react";
import Stock from "./Stock.jsx";
import { AddStock, FetchWatchlist, RemoveStock } from "../services/supabaseWatchlistService.js";
import Supabase from "../hooks/Supabase.js";
import { useSession} from "@clerk/clerk-react";
import '../App.css';

export default function StockList ({userId}) {
  const [symbol, setSymbol] = useState("");
  const [error, setError] = useState("");
  const [stocks, setStocks] = useState([]);

  const supabase = Supabase();

  const handleFetchStocks = async () => {
    const data = await FetchWatchlist(supabase, userId);
    setStocks(data);
  }

  const handleAddStock = async (e) => {
    e.preventDefault();
    setError("");
    const ticker = symbol.toUpperCase();
    try {
      await AddStock(supabase, ticker, userId);
      setSymbol("");
      await handleFetchStocks();
    } catch (err) {
      setError(`Supabase error: ${err}`)
    }
  }

  const removeStock = async (id) => {
    try {
      await RemoveStock(supabase, id);
      await handleFetchStocks();
    } catch (e) {
      setError(`Supabase error: ${e}`)
    }
  }

  useEffect( () => {if (userId) handleFetchStocks()}, [userId]);

  return (
    <div>
      <form className="stock-form" onSubmit={handleAddStock}>
        <input
          type="text"
          value={symbol}
          onChange={e => setSymbol(e.target.value)}
          placeholder="AAPL"/>
        <button>+</button>
      </form>
      {error && <p style={{color: "red"}}>{error}</p>}
      <ul className="stock-list">
        {stocks.map(stock => (<Stock stock={stock} removeStock={removeStock}></Stock>))}
      </ul>
    </div>
  )
}
