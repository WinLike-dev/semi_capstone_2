"use client";

import { useState } from "react";
import UserSurvey from "@/components/UserSurvey";
import AssetStatus from "@/components/AssetStatus";
import StockRecommendations from "@/components/StockRecommendations";
import StockList from "@/components/StockList";
import AIChat from "@/components/AIChat";
import styles from "./page.module.css";

export default function Home() {
  const [showSurvey, setShowSurvey] = useState(true);

  return (
    <main className={styles.mainContainer}>
      {showSurvey && <UserSurvey onComplete={() => setShowSurvey(false)} />}
      
      {!showSurvey && (
        <>
          <header className={styles.header}>
            <h1 className="gradient-text">AI Stock Dashboard</h1>
            <div className={styles.userInfo}>
              <span>Welcome, Investor</span>
            </div>
          </header>

          <div className={styles.dashboardGrid}>
            <div className={styles.mainContent}>
              <AssetStatus />
              <StockRecommendations />
              <StockList />
            </div>
            
            <aside className={styles.sidebar}>
              <AIChat />
            </aside>
          </div>
        </>
      )}
    </main>
  );
}
