import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function ItemList({ items, onDelete }) {
  if (!items.length) return <div className="empty-state">No item reports found.</div>;

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="item-card" key={item._id}>
          <div className="item-card-top">
            <span className={`type-chip type-${item.reportType.toLowerCase()}`}>{item.reportType}</span>
            <StatusBadge status={item.status} />
          </div>
          <h3>{item.itemName}</h3>
          <p>{item.description}</p>
          <div className="item-meta"><span>{item.category}</span><span>{item.location}</span></div>
          <div className="card-actions">
            <Link className="text-button" to={`/items/${item._id}`}>View Details</Link>
            <button className="danger-button" type="button" onClick={() => onDelete(item._id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}
