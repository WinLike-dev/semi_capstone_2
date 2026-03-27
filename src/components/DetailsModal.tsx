import styles from './DetailsModal.module.css';

interface DetailsModalProps {
  item: any;
  type: 'asset' | 'stock';
  onClose: () => void;
}

export default function DetailsModal({ item, type, onClose }: DetailsModalProps) {
  if (!item) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div 
        className={`glass-panel animate-fade-in ${styles.modal}`}
        onClick={e => e.stopPropagation()}
      >
        <div className={styles.header}>
          <div className={styles.titleGroup}>
            <div className={styles.icon}>{item.name.charAt(0)}</div>
            <div>
              <h2>{item.name}</h2>
              <p>{item.company || item.type}</p>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        </div>

        <div className={styles.content}>
          <div className={styles.priceSection}>
            <div className={styles.priceLabel}>현재가 / 평가금액</div>
            <div className={styles.priceValue}>
              ${(item.value || item.price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            {item.change !== undefined && (
              <div className={item.change >= 0 ? styles.positiveBadge : styles.negativeBadge}>
                {item.change >= 0 ? '+' : ''}{item.change}% (오늘)
              </div>
            )}
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statBox}>
              <span className={styles.statLabel}>거래량</span>
              <span className={styles.statValue}>1.2M</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statLabel}>고가</span>
              <span className={styles.statValue}>${((item.value || item.price) * 1.05).toFixed(2)}</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statLabel}>저가</span>
              <span className={styles.statValue}>${((item.value || item.price) * 0.95).toFixed(2)}</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statLabel}>PER</span>
              <span className={styles.statValue}>24.5</span>
            </div>
          </div>

          <div className={styles.chartPlaceholder}>
            <div className={styles.chartLine}></div>
            <p>인터랙티브 차트 불러오는 중...</p>
          </div>

          {type === 'stock' && (
            <div className={styles.actionButtons}>
              <button className={`button ${styles.btnBuy}`}>
                {item.name} 매수
              </button>
              <button className={`button ${styles.btnSell}`}>
                {item.name} 매도
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
