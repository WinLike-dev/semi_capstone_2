"use client";

import { useState } from "react";
import styles from "./StockList.module.css";
import DetailsModal from "./DetailsModal";

const MOCK_STOCKS = [
  { id: 1, name: "AAPL", company: "Apple Inc.", price: 175.40, change: 1.2 },
  { id: 2, name: "MSFT", company: "Microsoft Corp.", price: 335.20, change: -0.5 },
  { id: 3, name: "GOOGL", company: "Alphabet Inc.", price: 142.10, change: 0.8 },
  { id: 4, name: "AMZN", company: "Amazon.com Inc.", price: 130.50, change: 2.1 },
  { id: 5, name: "TSLA", company: "Tesla Inc.", price: 215.30, change: -1.5 },
];

export default function StockList() {
  const [selectedStock, setSelectedStock] = useState<any | null>(null);

  return (
    <section className={`glass-panel ${styles.stockListSection}`}>
      <h2>시장 동향</h2>
      
      <div className={styles.tableContainer}>
        <table className={styles.stockTable}>
          <thead>
            <tr>
              <th>종목 기호</th>
              <th>회사명</th>
              <th>현재가</th>
              <th>등락률</th>
              <th>액션</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_STOCKS.map((stock) => (
              <tr key={stock.id} onClick={() => setSelectedStock(stock)}>
                <td className={styles.symbol}>{stock.name}</td>
                <td className={styles.company}>{stock.company}</td>
                <td className={styles.price}>${stock.price.toFixed(2)}</td>
                <td className={stock.change >= 0 ? styles.positive : styles.negative}>
                  {stock.change >= 0 ? "+" : ""}{stock.change}%
                </td>
                <td>
                  <button className={`button ${styles.tradeBtn}`}>거래</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedStock && (
        <DetailsModal 
          item={selectedStock} 
          type="stock" 
          onClose={() => setSelectedStock(null)} 
        />
      )}
    </section>
  );
}
