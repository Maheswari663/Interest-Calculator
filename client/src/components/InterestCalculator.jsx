import React, { useState, useEffect } from 'react';

const InterestCalculator = () => {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [output, setOutput] = useState(null);

  useEffect(() => {
    if (amount && rate && fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);
      const diff = Math.abs(end - start);
      const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

      const perDayInterest = (amount / 1000) * rate;
      const interest = Math.round(perDayInterest * days);
      const total = parseFloat(amount) + interest;

      setOutput({ days, interest, total });
    }
  }, [amount, rate, fromDate, toDate]);

  return (
    <div className="calculator">
      <h2>💰 Interest Calculator</h2>
     Principal:<input type="number" placeholder="Principal (₹)" value={amount} onChange={(e) => setAmount(e.target.value)} />
     Rate<input type="number" placeholder="Rate (₹ per 1000/day)" value={rate} onChange={(e) => setRate(e.target.value)} />
      <label>From Date:</label>
      <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
      <label>To Date:</label>
      <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />

      {output && (
        <div className="result">
          <p><strong>Duration:</strong> {output.days} days</p>
          <p><strong>Interest:</strong> ₹{output.interest.toLocaleString()}</p>
          <p><strong>Total:</strong> ₹{output.total.toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};

export default InterestCalculator;
