import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/items')
      .then((res) => {
        if (!res.ok) throw new Error('status ' + res.status);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch(() => {
        if (!cancelled) setError('Failed to load items. Something went wrong.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function addItem(newItem) {
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem)
      });
      if (!res.ok) return false;
      const created = await res.json();
      setItems((old) => [...old, created]);
      return true;
    } catch (e) {
      return false;
    }
  }

  let content;
  if (loading) {
    content = <p role="status">Loading...</p>;
  } else if (error) {
    content = <p className="error">{error}</p>;
  } else if (selected) {
    content = <ItemDetail item={selected} onBack={() => setSelected(null)} />;
  } else {
    content = <ItemList items={items} onSelect={setSelected} />;
  }

  return (
    <div className="app">
      <h1>Items</h1>
      {content}
      {!loading && !error && !selected && <AddItemForm onAdd={addItem} />}
    </div>
  );
}
