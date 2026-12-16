import React, { useState, useEffect } from 'react';

export default function App() {
  const [score, setScore] = useState(0);
  const [isTracing, setIsTracing] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleTraceComplete = () => {
    setIsTracing(true);
    // منطق التتبع والتقييم الصوتي والمكافآت
    setTimeout(() => {
      setIsTracing(false);
      setScore(s => s + 10);
      setFeedback('أحسنت! تم احتساب النقاط.');
    }, 1500);
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>لعبة علمني</h1>
      <p>النقاط: {score}</p>
      <div
        onClick={handleTraceComplete}
        style={{
          border: '2px dashed #ccc,
          padding: '40px',
          margin: '20px auto',
          maxWidth: '300px',
          cursor: 'pointer'
        }}
      >
        {isTracing ? 'جاري التقييم...' : 'ارسم هنا للتتبع'}
      </div>
      <p>{feedback}</p>
    </div>
  );
}
