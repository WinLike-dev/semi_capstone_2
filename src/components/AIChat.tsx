"use client";

import { useState } from "react";
import styles from "./AIChat.module.css";

interface WidgetOption {
  id: string;
  label: string;
  type: 'widget' | 'action';
}

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  options?: WidgetOption[];
}

const WIDGET_OPTIONS: WidgetOption[] = [
  { id: 'compare', label: '📊 즉석 비교 위젯', type: 'widget' },
  { id: 'heatmap', label: '🗺️ 섹터별 자금흐름 히트맵', type: 'widget' },
  { id: 'news', label: '📰 실시간 뉴스 추천', type: 'widget' },
  { id: 'theme', label: '🎨 UI 테마 변경', type: 'action' },
];

const INITIAL_MESSAGES: Message[] = [
  { 
    id: 1, 
    text: "안녕하세요! 저는 AI 트레이딩 어시스턴트입니다. 아래 기능을 클릭하시면 화면 좌측에 즉시 표시됩니다.", 
    isBot: true,
    options: WIDGET_OPTIONS
  },
];

interface AIChatProps {
  onSelectWidget: (widgetId: string) => void;
  onThemeToggle: () => void;
}

export default function AIChat({ onSelectWidget, onThemeToggle }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now(), text: input, isBot: false };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Mock AI Response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: `"${userMsg.text}"에 대한 분석 결과입니다. 다음 AI 위젯들도 함께 활용해보세요.`,
          isBot: true,
          options: WIDGET_OPTIONS
        },
      ]);
    }, 800);
  };

  const handleOptionClick = (opt: WidgetOption) => {
    if (opt.type === 'widget') {
      onSelectWidget(opt.id);
      setMessages((prev) => [...prev, {
        id: Date.now(),
        text: `'${opt.label}' 위젯을 대시보드 메인 화면에 띄웠습니다! 확인해 보세요.`,
        isBot: true
      }]);
    } else if (opt.type === 'action' && opt.id === 'theme') {
      onThemeToggle();
      setMessages((prev) => [...prev, {
        id: Date.now(),
        text: `UI 스타일을 즉시 변경했습니다! 생동감 있는 투자 환경을 구성해 보세요.`,
        isBot: true
      }]);
    }
  };

  return (
    <div className={`glass-panel ${styles.chatContainer}`}>
      <div className={styles.chatHeader}>
        <div className={styles.botIcon}>AI</div>
        <div>
          <h3>AI 어시스턴트</h3>
          <span className={styles.onlineStatus}>온라인</span>
        </div>
      </div>

      <div className={styles.messagesArea}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`${styles.messageWrapper} ${
              msg.isBot ? styles.botWrapper : styles.userWrapper
            }`}
          >
            <div className={styles.messageContent}>
              <div
                className={`${styles.message} ${
                  msg.isBot ? styles.botMessage : styles.userMessage
                }`}
              >
                {msg.text}
              </div>
              {msg.options && (
                <div className={styles.optionsContainer}>
                  {msg.options.map((opt) => (
                    <button 
                      key={opt.id} 
                      className={styles.optionBtn}
                      onClick={() => handleOptionClick(opt)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <form className={styles.inputArea} onSubmit={handleSend}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="주식에 대해 물어보세요..."
          className={`input ${styles.chatInput}`}
        />
        <button type="submit" className={`button ${styles.sendBtn}`}>
          전송
        </button>
      </form>
    </div>
  );
}
