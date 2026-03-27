import { useState } from 'react';
import styles from './UserSurvey.module.css';

interface UserSurveyProps {
  onComplete: () => void;
}

export default function UserSurvey({ onComplete }: UserSurveyProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    experience: '',
    goal: '',
    risk: ''
  });

  const handleNext = () => setStep(step + 1);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete();
  };

  return (
    <div className={styles.overlay}>
      <div className={`glass-panel animate-fade-in ${styles.modal}`}>
        <div className={styles.header}>
          <h2>AI 주식 예측기에 오신 것을 환영합니다</h2>
          <p>맞춤형 AI 투자 전략을 설정해 보세요.</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.formContainer}>
          {step === 1 && (
            <div className={styles.step}>
              <h3>투자 경험이 어떻게 되시나요?</h3>
              <div className={styles.options}>
                {['초보자', '중급자', '고급자'].map((option) => (
                  <label key={option} className={styles.optionLabel}>
                    <input
                      type="radio"
                      name="experience"
                      checked={formData.experience === option}
                      onChange={() => setFormData({ ...formData, experience: option })}
                      required
                    />
                    <div className={styles.radioCard}>{option}</div>
                  </label>
                ))}
              </div>
              <button 
                type="button" 
                className="button button-primary" 
                onClick={handleNext}
                disabled={!formData.experience}
              >
                다음 단계
              </button>
            </div>
          )}

          {step === 2 && (
            <div className={styles.step}>
              <h3>주요 투자 목표는 무엇인가요?</h3>
              <div className={styles.options}>
                {['단기 트레이딩', '장기 성장', '배당 수익'].map((option) => (
                  <label key={option} className={styles.optionLabel}>
                    <input
                      type="radio"
                      name="goal"
                      checked={formData.goal === option}
                      onChange={() => setFormData({ ...formData, goal: option })}
                      required
                    />
                    <div className={styles.radioCard}>{option}</div>
                  </label>
                ))}
              </div>
              <div className={styles.actions}>
                <button type="button" className="button" onClick={() => setStep(1)}>뒤로</button>
                <button 
                  type="button" 
                  className="button button-primary" 
                  onClick={handleNext}
                  disabled={!formData.goal}
                >
                  다음 단계
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className={styles.step}>
              <h3>어느 정도의 위험을 감수할 수 있나요?</h3>
              <div className={styles.options}>
                {['저위험 (안정형)', '중위험 (중립형)', '고위험 (공격형)'].map((option) => (
                  <label key={option} className={styles.optionLabel}>
                    <input
                      type="radio"
                      name="risk"
                      checked={formData.risk === option}
                      onChange={() => setFormData({ ...formData, risk: option })}
                      required
                    />
                    <div className={styles.radioCard}>{option}</div>
                  </label>
                ))}
              </div>
              <div className={styles.actions}>
                <button type="button" className="button" onClick={() => setStep(2)}>뒤로</button>
                <button 
                  type="submit" 
                  className="button button-primary"
                  disabled={!formData.risk}
                >
                  설정 완료
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
