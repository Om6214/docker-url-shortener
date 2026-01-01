import { useState } from 'react';
import { createShortUrl } from '../api/urlApi';

export default function CreateUrl() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    try {
      setError('');
      const data = await createShortUrl(url);
      setResult(data);
    } catch {
      setError('Invalid URL or server error');
    }
  };

  return (
    <div>
      <h2>Create Short URL</h2>

      <input
        type="text"
        placeholder="Enter original URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={handleSubmit}>Create</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {result && (
        <div>
          <p>Short URL:</p>
          <a
            href={`${import.meta.env.VITE_API_BASE_URL}/${result.shortCode}`}
            target="_blank"
          >
            {result.shortCode}
          </a>
        </div>
      )}
    </div>
  );
}
