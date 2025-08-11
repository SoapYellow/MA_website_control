import React, { useState } from 'react';
import axios from 'axios';

const SumComponent = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState(null);

  const sendNumbers = async () => {
    try {
      const response = await axios.post('http://127.0.0.1:5000/api/sum', {
        a: parseInt(a),
        b: parseInt(b)
      });
      setResult(response.data.sum);
    } catch (err) {
      console.error(err);
      setResult('Error');
    }
  };

  return (
    <div style={{ marginTop: '2rem', padding: '1rem', background: '#f9f9f9', borderRadius: '8px' }}>
      <h3>Sum Two Numbers (Python Backend)</h3>
      <input
        type="number"
        placeholder="Enter A"
        value={a}
        onChange={(e) => setA(e.target.value)}
        style={{ marginRight: '8px', padding: '4px' }}
      />
      <input
        type="number"
        placeholder="Enter B"
        value={b}
        onChange={(e) => setB(e.target.value)}
        style={{ marginRight: '8px', padding: '4px' }}
      />
      <button onClick={sendNumbers}>Get Sum</button>
      {result !== null && (
        <p style={{ marginTop: '12px' }}>✅ Sum: <strong>{result}</strong></p>
      )}
    </div>
  );
};

export default SumComponent;