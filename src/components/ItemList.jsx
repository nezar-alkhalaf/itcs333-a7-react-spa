export default function ItemList({ items, onSelect }) {
  if (items.length === 0) {
    return <p>No items yet.</p>;
  }

  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.id}>
          <button type="button" className="item-btn" onClick={() => onSelect(item)}>
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
