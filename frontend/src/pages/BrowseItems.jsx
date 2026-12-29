import { useEffect, useState } from 'react';
import ItemList from '../components/ItemList';
import { getItems, deleteItem } from '../services/item.service';

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  const loadItems = async () => {
    try {
      setItems(await getItems({ search, reportType, category }));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { loadItems(); }, [search, reportType, category]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item report?')) return;
    try {
      await deleteItem(id);
      setItems((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="page">
      <div className="page-heading"><p className="eyebrow">Search the community reports</p><h1>Browse Items</h1></div>
      {error && <div className="alert error">{error}</div>}
      <div className="filters">
        <input type="search" placeholder="Search by item name..." value={search} onChange={(event) => setSearch(event.target.value)} />
        <select value={reportType} onChange={(event) => setReportType(event.target.value)}>
          <option value="">All report types</option><option>Lost</option><option>Found</option>
        </select>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option><option>Electronics</option><option>ID Card</option>
          <option>Books</option><option>Bags</option><option>Accessories</option><option>Other</option>
        </select>
      </div>
      <ItemList items={items} onDelete={handleDelete} />
    </section>
  );
}
