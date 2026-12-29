import { useEffect, useState } from 'react';
import ItemList from '../components/ItemList';
import { getItems, deleteItem } from '../services/item.service';

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const fetchItems = async () => {
      try {
        const data = await getItems({ search, reportType, category }, controller.signal);
        if (active) {
          setItems(data);
          setError('');
        }
      } catch (err) {
        if (err.name !== 'AbortError' && active) {
          setError(err.message);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchItems();

    return () => {
      active = false;
      controller.abort();
    };
  }, [search, reportType, category]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item report?')) return;
    setNotice('');
    setError('');
    try {
      await deleteItem(id);
      setItems((current) => current.filter((item) => item._id !== id));
      setNotice('Item report deleted successfully.');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="page">
      <div className="page-heading"><p className="eyebrow">Search the community reports</p><h1>Browse Items</h1></div>
      {error && <div className="alert error" role="alert">{error}</div>}
      {notice && <div className="alert success" role="status">{notice}</div>}
      <div className="filters">
        <input type="search" placeholder="Search by item name..." value={search} onChange={(event) => { setLoading(true); setSearch(event.target.value); }} />
        <select value={reportType} onChange={(event) => { setLoading(true); setReportType(event.target.value); }}>
          <option value="">All report types</option><option>Lost</option><option>Found</option>
        </select>
        <select value={category} onChange={(event) => { setLoading(true); setCategory(event.target.value); }}>
          <option value="">All categories</option><option>Electronics</option><option>ID Card</option>
          <option>Books</option><option>Bags</option><option>Accessories</option><option>Other</option>
        </select>
      </div>
      {loading ? <div className="loading">Loading items...</div> : <ItemList items={items} onDelete={handleDelete} />}
    </section>
  );
}
