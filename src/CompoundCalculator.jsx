import React, { useState, useMemo } from 'react';

const Calculator = () => {
  const [num1, setNum1] = useState(null);
  const [num2, setNum2] = useState(null);
  const [targetDate, setTargetDate] = useState('');
  const [result, setResult] = useState(null);

  const calculate = () => {
    if (!targetDate) {
      alert('Խնդրում ենք ընտրել վերջնաժամկետը։');
      return;
    }

    let currentNum1 = parseFloat(num1);
    let currentNum2 = parseFloat(num2);
    let totalAdded = 0;

    const startDate = new Date();
    const endDate = new Date(targetDate);
    const timeDiff = endDate.getTime() - startDate.getTime();
    const totalDays = Math.ceil(timeDiff / (1000 * 3600 * 24));

    if (totalDays < 0) {
      alert('Ընտրեք ապագա ամսաթիվ։');
      return;
    }

    const cycles = Math.floor(totalDays / 6);

    for (let i = 0; i < cycles; i++) {
      const percentage = currentNum1 * 0.06;
      currentNum2 -= percentage;
      currentNum1 += percentage;
      totalAdded += percentage;
    }

    setResult({
      finalNum1: currentNum1.toFixed(2),
      finalNum2: currentNum2.toFixed(2),
      totalAdded: totalAdded.toFixed(2),
    });
  };

  const percentageOver50Days = useMemo(() => {
    let currentNum1 = parseFloat(num1);
    let days = 0;
    
    // Հաշվարկում ենք ցիկլերը, մինչև տոկոսը կգերազանցի 50-ը
    while (currentNum1 * 0.06 <= 50) {
      const percentage = currentNum1 * 0.06;
      currentNum1 += percentage;
      days += 6;
      
      // Եթե num1-ը անվերջ աճի, կանխարգելում ենք անվերջ ցիկլը
      if (days > 10000) return null;
    }

    return days;
  }, [num1]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Calculator</h1>
      <div>
        <label>
          ATU: &nbsp;
          <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)} />
        </label>
      </div>
      <div style={{ marginTop: '10px' }}>
        <label>
          SATU: &nbsp;
          <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} />
        </label>
      </div>
      <div style={{ marginTop: '10px' }}>
        <label>
          End Date: &nbsp;
          <input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
        </label>
      </div>
      <button onClick={calculate} style={{ marginTop: '20px', padding: '10px' }}>
        Calculate
      </button>
      {result && (
        <div style={{ marginTop: '30px', borderTop: '1px solid #ccc', paddingTop: '20px' }}>
          <h2>Result</h2>
          <p>
            Total ATU: <strong>{result.finalNum1}</strong>
          </p>
          <p>
            Total SATU: <strong>{result.finalNum2}</strong>
          </p>
          <p>
            Total added: <strong>{result.totalAdded}</strong>
          </p>
        </div>
      )}
      {percentageOver50Days && (
        <div style={{ marginTop: '30px', borderTop: '1px solid #ccc', paddingTop: '20px' }}>
          <h2>More Info</h2>
          <p>
            The first time the added percentage will exceed 50 is in approximately <strong> {percentageOver50Days}</strong> days.
          </p>
        </div>
      )}
    </div>
  );
};

export default Calculator;