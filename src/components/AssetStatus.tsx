import { useState } from 'react';
import styles from './AssetStatus.module.css';
import DetailsModal from './DetailsModal';

export default function AssetStatus() {
  const [selectedAsset, setSelectedAsset] = useState<any>(null);

  const mockAssets = [
    { id: 1, name: 'AAPL', type: '주식', value: 45200.50, change: 2.4, shares: 250 },
    { id: 2, name: 'MSFT', type: '주식', value: 32100.20, change: 1.2, shares: 120 },
    { id: 3, name: 'Cash', type: '현금', value: 15000.00, change: 0, shares: 15000 },
  ];

  const totalValue = mockAssets.reduce((sum, asset) => sum + asset.value, 0);

  return (
    <>
      <section className={`glass-panel ${styles.container}`}>
        <div className={styles.header}>
          <h2>총 자산 가치</h2>
          <div className={styles.balance}>
            <span className={styles.currency}>$</span>
            {totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={styles.totalChange}>
            <span className={styles.positive}>+$1,452.30 (1.6%)</span> 오늘
          </div>
        </div>

        <div className={styles.assetList}>
          <h3>보유 자산</h3>
          <div className={styles.grid}>
            {mockAssets.map((asset) => (
              <div 
                key={asset.id} 
                className={styles.assetCard}
                onClick={() => setSelectedAsset(asset)}
              >
                <div className={styles.assetIcon}>
                  {asset.name.substring(0, 1)}
                </div>
                <div className={styles.assetInfo}>
                  <h4>{asset.name}</h4>
                  <p>{asset.type}</p>
                </div>
                <div className={styles.assetValue}>
                  <p className={styles.value}>${asset.value.toLocaleString()}</p>
                  {asset.change !== 0 && (
                    <p className={asset.change > 0 ? styles.positiveText : styles.negativeText}>
                      {asset.change > 0 ? '+' : ''}{asset.change}%
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedAsset && (
        <DetailsModal 
          item={selectedAsset} 
          type="asset" 
          onClose={() => setSelectedAsset(null)} 
        />
      )}
    </>
  );
}
