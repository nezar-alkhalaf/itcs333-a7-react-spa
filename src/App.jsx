import { useState, useEffect } from 'react'
import ItemList from './components/ItemList'
import ItemDetail from './components/ItemDetail'
import AddItemForm from './components/AddItemForm'

export default function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/items')
        if (!res.ok) {
          setError('Failed to load items. Something went wrong.')
        } else {
          const data = await res.json()
          setItems(data)
        }
      } catch (err) {
        setError('Failed to load items. Something went wrong.')
      }
      setLoading(false)
    }
    load()
  }, [])

  async function addItem(newItem) {
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem)
      })
      if (!res.ok) return false
      const item = await res.json()
      setItems([...items, item])
      return true
    } catch (err) {
      return false
    }
  }

  if (loading) {
    return (
      <div className="app">
        <h1>Items</h1>
        <p role="status">Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <h1>Items</h1>
        <p className="error">{error}</p>
      </div>
    )
  }

  return (
    <div className="app">
      <h1>Items</h1>
      {selected ? (
        <ItemDetail item={selected} onBack={() => setSelected(null)} />
      ) : (
        <>
          <ItemList items={items} onSelect={setSelected} />
          <AddItemForm onAdd={addItem} />
        </>
      )}
    </div>
  )
}
