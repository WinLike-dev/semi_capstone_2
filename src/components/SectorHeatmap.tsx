import styles from './Widget.module.css';

interface WidgetProps {
  onClose?: () => void;
}

export default function SectorHeatmap({ onClose }: WidgetProps) {
  return (
    <div className={`animate-fade-in ${styles.widgetContainer}`}>
      <div className={styles.widgetHeader}>
        <h3>섹터별 자금흐름 히트맵</h3>
        {onClose && (
          <button className={styles.closeBtn} onClick={onClose}>
            &times;
          </button>
        )}
      </div>
      <div className={styles.heatmapGrid}>
        <div className={styles.heatCell} style={{ background: 'rgba(39, 174, 96, 0.4)' }}>Technology (+2.4%)</div>
        <div className={styles.heatCell} style={{ background: 'rgba(235, 87, 87, 0.4)' }}>Healthcare (-1.1%)</div>
        <div className={styles.heatCell} style={{ background: 'rgba(39, 174, 96, 0.2)' }}>Finance (+0.8%)</div>
        <div className={styles.heatCell} style={{ background: 'rgba(235, 87, 87, 0.2)' }}>Consumer (-0.3%)</div>
      </div>
    </div>
  );
}
