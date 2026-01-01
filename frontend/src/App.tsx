import CreateUrl from './components/CreateUrl';
import UrlStats from './components/UrlStats';

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>URL Shortener</h1>
      <CreateUrl />
      <hr />
      <UrlStats />
    </div>
  );
}

export default App;
