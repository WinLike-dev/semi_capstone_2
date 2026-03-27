import styles from './Widget.module.css';

interface WidgetProps {
  onClose?: () => void;
}

export default function NewsRecommendation({ onClose }: WidgetProps) {
  return (
    <div className={`animate-fade-in ${styles.widgetContainer}`}>
      <div className={styles.widgetHeader}>
        <h3>실시간 맞춤 뉴스 추천</h3>
        {onClose && (
          <button className={styles.closeBtn} onClick={onClose}>
            &times;
          </button>
        )}
      </div>
      <ul className={styles.newsList}>
        <li>
          <span className={styles.newsTag}>AI/Tech</span>
          <p>엔비디아 칩 수요 급증으로 반도체 섹터 전반에 강세 기대감이 확산되고 있습니다.</p>
        </li>
        <li>
          <span className={styles.newsTag}>Macro</span>
          <p>금리 인하 기대감에 성장주로 자금 유입이 가속화될 전망입니다.</p>
        </li>
      </ul>
    </div>
  );
}
