export default function ItemDetail({ item, onBack }) {
  return (
    <div className="item-detail">
      <h2>{item.name}</h2>
      <p>ID: {item.id}</p>
      <p>Price: {item.price} BD</p>
      <button type="button" onClick={onBack}>Back to list</button>
    </div>
  );
}
