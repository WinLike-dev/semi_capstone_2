import styles from './Widget.module.css';

interface WidgetProps {
  onClose?: () => void;
}

export default function InstantComparison({ onClose }: WidgetProps) {
  return (
    <div className={`animate-fade-in ${styles.widgetContainer}`}>
      <div className={styles.widgetHeader}>
        <h3>즉석 종목 비교</h3>
        {onClose && (
          <button className={styles.closeBtn} onClick={onClose}>
            &times;
          </button>
        )}
      </div>
      <div className={styles.compareGrid}>
        <div className={styles.stockCard}>
          <h4>AAPL (Apple)</h4>
          <p className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>$175.50</p>
          <span className="text-success">+1.2%</span>
        </div>
        <div className={styles.vs}>VS</div>
        <div className={styles.stockCard}>
          <h4>MSFT (Microsoft)</h4>
          <p className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>$330.10</p>
          <span className="text-danger">-0.5%</span>
        </div>
      </div>
    </div>
  );
}
