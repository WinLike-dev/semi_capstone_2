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
          <h2>Welcome to AI Stock Predictor</h2>
          <p>Let's personalize your AI investment strategy.</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.formContainer}>
          {step === 1 && (
            <div className={styles.step}>
              <h3>What is your investment experience?</h3>
              <div className={styles.options}>
                {['Beginner', 'Intermediate', 'Advanced'].map((option) => (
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
                Next Step
              </button>
            </div>
          )}

          {step === 2 && (
            <div className={styles.step}>
              <h3>What are your primary goals?</h3>
              <div className={styles.options}>
                {['Short-term trading', 'Long-term growth', 'Dividend income'].map((option) => (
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
                <button type="button" className="button" onClick={() => setStep(1)}>Back</button>
                <button 
                  type="button" 
                  className="button button-primary" 
                  onClick={handleNext}
                  disabled={!formData.goal}
                >
                  Next Step
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className={styles.step}>
              <h3>How much risk are you willing to take?</h3>
              <div className={styles.options}>
                {['Low Risk', 'Moderate Risk', 'High Risk'].map((option) => (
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
                <button type="button" className="button" onClick={() => setStep(2)}>Back</button>
                <button 
                  type="submit" 
                  className="button button-primary"
                  disabled={!formData.risk}
                >
                  Complete Setup
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
