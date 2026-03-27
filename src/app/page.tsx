"use client";

import { useState } from "react";
import UserSurvey from "@/components/UserSurvey";
import AssetStatus from "@/components/AssetStatus";
import StockRecommendations from "@/components/StockRecommendations";
import StockList from "@/components/StockList";
import AIChat from "@/components/AIChat";
import InstantComparison from "@/components/InstantComparison";
import SectorHeatmap from "@/components/SectorHeatmap";
import NewsRecommendation from "@/components/NewsRecommendation";
import styles from "./page.module.css";

export default function Home() {
  const [showSurvey, setShowSurvey] = useState(true);
  const [activeWidget, setActiveWidget] = useState<string | null>(null);
  const [isLightMode, setIsLightMode] = useState(false);

  return (
    <main 
      className={styles.mainContainer}
      style={{ 
        filter: isLightMode ? 'invert(1) hue-rotate(180deg)' : 'none', 
        transition: 'filter 0.5s ease',
        minHeight: '100vh',
        background: 'var(--background)'
      }}
    >
      {showSurvey && <UserSurvey onComplete={() => setShowSurvey(false)} />}
      
      {!showSurvey && (
        <>
          <header className={styles.header}>
            <h1 className="gradient-text">AI 주식 대시보드</h1>
            <div className={styles.userInfo}>
              <span>환영합니다, 투자자님</span>
            </div>
          </header>

          <div className={styles.dashboardGrid}>
            <div className={styles.mainContent}>
              {/* 채팅창에서 선택된 위젯 렌더링 영역 */}
              {activeWidget === 'compare' && <InstantComparison onClose={() => setActiveWidget(null)} />}
              {activeWidget === 'heatmap' && <SectorHeatmap onClose={() => setActiveWidget(null)} />}
              {activeWidget === 'news' && <NewsRecommendation onClose={() => setActiveWidget(null)} />}

              <AssetStatus />
              <StockRecommendations />
              <StockList />
            </div>
            
            <aside className={styles.sidebar}>
              <AIChat 
                onSelectWidget={(widgetId) => setActiveWidget(widgetId)}
                onThemeToggle={() => setIsLightMode(!isLightMode)}
              />
            </aside>
          </div>
        </>
      )}
    </main>
  );
}
