
import React, { useState, useEffect } from "react";
import "./App.css";

function SumCalculator() {
  const [numbers, setNumbers] = useState([]);
  const [sum, setSum] = useState(0);

  const handleChange = (e) => {
    const value = parseInt(e.target.value, 10);

    if (!isNaN(value)) {
      setNumbers((prevNumbers) => [...prevNumbers, value]);
    }
  };

  useEffect(() => {
    const calculateSum = async () => {
      const total = await Promise.resolve(
        numbers.reduce((acc, num) => acc + num, 0)
      );

      setSum(total);
    };

    calculateSum();
  }, [numbers]);

  return (
    <div className="App">
      <h1>Sum Calculator</h1>

      <input
        type="number"
        placeholder="Enter a number"
        onChange={handleChange}
      />

      <h2>Sum: {sum}</h2>
    </div>
  );
}

export default SumCalculator;
