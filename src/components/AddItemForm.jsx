import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [cost, setCost] = useState('');
  const [msg, setMsg] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === '') {
      setMsg('Name is required');
      return;
    }
    let p = 0;
    if (cost !== '') {
      p = Number(cost);
      if (isNaN(p) || p < 0) {
        setMsg('Cost must be a positive number');
        return;
      }
    }

    setMsg('');
    setSaving(true);
    const ok = await onAdd({ name: name.trim(), price: p });
    setSaving(false);
    if (ok) {
      setName('');
      setCost('');
    } else {
      setMsg('Could not add the item, try again');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Add item</h2>
      <div>
        <label htmlFor="item-name">Name</label>
        <input id="item-name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="item-cost">Cost (BD)</label>
        <input id="item-cost" type="number" step="0.01" min="0" value={cost} onChange={(e) => setCost(e.target.value)} />
      </div>
      {msg && <p className="form-msg">{msg}</p>}
      <button type="submit" disabled={saving}>Add</button>
    </form>
  );
}
