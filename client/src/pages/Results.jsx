import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import Card from '../components/Card';

export default function Results() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    api.getResults().then(setResults);
  }, []);

  return (
    <div className="space-y-6">
      <Card>
        <h3 className="font-medium mb-2">ISA Scores</h3>
        {results.map(r => (
          <div key={r.subject} className="p-3 border-b last:border-none">
            <div className="font-semibold">{r.subject}</div>
            <div className="text-sm text-gray-500">
              ISA1: {r.isa1} | ISA2: {r.isa2} | ISA3: {r.isa3}
            </div>
            <div className="text-lg font-bold">Final: {r.final}</div>
          </div>
        ))}
      </Card>
    </div>
  );
}
