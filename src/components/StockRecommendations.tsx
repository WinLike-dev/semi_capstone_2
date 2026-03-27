import { useState } from 'react';
import styles from './StockRecommendations.module.css';
import DetailsModal from './DetailsModal';

export default function StockRecommendations() {
  const [selectedStock, setSelectedStock] = useState<any>(null);

  const recommendations = [
    { id: 1, name: 'NVDA', company: 'NVIDIA Corp', price: 924.50, change: 4.8, aiScore: 98, reason: 'AI 모멘텀 증가' },
    { id: 2, name: 'AMD', company: 'Advanced Micro Devices', price: 164.20, change: 2.1, aiScore: 89, reason: '서버 칩 수요 강력' },
    { id: 3, name: 'TSM', company: 'Taiwan Semiconductor', price: 139.80, change: 1.5, aiScore: 85, reason: '파운드리 성장 주도' }
  ];

  return (
    <>
      <section className={`glass-panel ${styles.container}`}>
        <div className={styles.header}>
          <h2>AI 추천 종목</h2>
          <span className={styles.badge}>실시간</span>
        </div>
        
        <div className={styles.stockList}>
          {recommendations.map(stock => (
            <div 
              key={stock.id} 
              className={styles.stockCard}
              onClick={() => setSelectedStock(stock)}
            >
              <div className={styles.stockHeader}>
                <div className={styles.tickerGroup}>
                  <div className={styles.logoBadge}>{stock.name.charAt(0)}</div>
                  <div>
                    <h4>{stock.name}</h4>
                    <p className={styles.companyName}>{stock.company}</p>
                  </div>
                </div>
                <div className={styles.priceGroup}>
                  <span className={styles.price}>${stock.price.toFixed(2)}</span>
                  <span className={styles.positiveText}>+{stock.change}%</span>
                </div>
              </div>
              
              <div className={styles.aiInsight}>
                <div className={styles.scoreBar}>
                  <div className={styles.scoreFill} style={{ width: `${stock.aiScore}%` }}></div>
                </div>
                <div className={styles.insightText}>
                  <strong>AI 일치율 {stock.aiScore}%:</strong> {stock.reason}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedStock && (
        <DetailsModal 
          item={selectedStock} 
          type="stock" 
          onClose={() => setSelectedStock(null)} 
        />
      )}
    </>
  );
}
