import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { getItem, updateItem, deleteItem } from '../services/item.service';

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => { getItem(id).then(setItem).catch((err) => setError(err.message)); }, [id]);

  const handleStatus = async (status) => {
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const updated = await updateItem(id, { status });
      setItem(updated);
      setSuccess(`Status updated to ${updated.status} and saved.`);
    }
    catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this item report?')) return;
    setSaving(true);
    setError('');
    setSuccess('');
    try { await deleteItem(id); navigate('/browse'); }
    catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  if (!item && error) return <section className="page"><div className="alert error" role="alert">{error}</div></section>;
  if (!item) return <section className="page"><div className="loading">Loading item details...</div></section>;

  return (
    <section className="page">
      <button className="back-button" type="button" onClick={() => navigate(-1)}>← Back</button>
      {error && <div className="alert error" role="alert">{error}</div>}
      {success && <div className="alert success" role="status">{success}</div>}
      <article className="details-card">
        <div className="details-header">
          <div><p className="eyebrow">{item.category} · {item.reportType}</p><h1>{item.itemName}</h1></div>
          <StatusBadge status={item.status} />
        </div>
        <p className="details-description">{item.description}</p>
        <dl className="details-grid">
          <div><dt>Location</dt><dd>{item.location}</dd></div>
          <div><dt>Report date</dt><dd>{new Date(item.reportDate).toLocaleDateString()}</dd></div>
          <div><dt>Student name</dt><dd>{item.studentName}</dd></div>
          <div><dt>Roll number</dt><dd>{item.rollNumber}</dd></div>
          <div><dt>Contact email</dt><dd>{item.contactEmail}</dd></div>
          <div><dt>Report type</dt><dd>{item.reportType}</dd></div>
          <div><dt>Status</dt><dd>{item.status}</dd></div>
          <div><dt>Created</dt><dd>{item.createdAt ? new Date(item.createdAt).toLocaleString() : '—'}</dd></div>
          <div><dt>Last updated</dt><dd>{item.updatedAt ? new Date(item.updatedAt).toLocaleString() : '—'}</dd></div>
        </dl>
        <div className="status-actions">
          <span>Update status</span>
          <button type="button" disabled={saving || item.status === 'Open'} onClick={() => handleStatus('Open')}>Open</button>
          <button type="button" disabled={saving || item.status === 'Claimed'} onClick={() => handleStatus('Claimed')}>Claimed</button>
          <button type="button" disabled={saving || item.status === 'Returned'} onClick={() => handleStatus('Returned')}>Returned</button>
          <button className="danger-button" type="button" disabled={saving} onClick={handleDelete}>Delete</button>
        </div>
      </article>
    </section>
  );
}
