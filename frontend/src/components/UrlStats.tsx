import { useState } from 'react';
import { getStats } from '../api/urlApi';

export default function UrlStats() {
  const [code, setCode] = useState('');
  const [stats, setStats] = useState<any>(null);

  const fetchStats = async () => {
    const data = await getStats(code);
    setStats(data);
  };

  return (
    <div>
      <h2>URL Stats</h2>

      <input
        placeholder="Enter short code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button onClick={fetchStats}>Get Stats</button>

      {stats && (
        <div>
          <p>Original URL: {stats.originalUrl}</p>
          <p>Clicks: {stats.clicks}</p>
        </div>
      )}
    </div>
  );
}
