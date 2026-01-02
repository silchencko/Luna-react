import React, { useState, useEffect } from "react";
import {getDailyPerformance} from "../services/alphaVantageService.js";

export default function Stock ({stock, removeStock}) {
  const [performance, setPerformance] = useState("");
  const loadPerformance = async () => {
    const performance = await getDailyPerformance(stock.symbol)
    setPerformance(performance);
  }

  const perfColor = () => isNaN(parseFloat(performance)) ? "black" : performance >= 0 ? 'green' : 'red';

  useEffect( () => loadPerformance, [stock]);

  return (
    <li key={stock.id}>
      <span>
        <strong>{stock.symbol}</strong>{" "}
        <span style={{color: perfColor()}}>{performance}%</span>
      </span>
      <button className="remove-btn" onClick={() => removeStock(stock.id)}>X</button>
    </li>
  )
}
