import { useState } from 'react';
import { Link } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

export default function ReportItem() {
  const [error, setError] = useState('');
  const [successItem, setSuccessItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (item) => {
    setSubmitting(true);
    setError('');
    setSuccessItem(null);
    try {
      const created = await createItem(item);
      setSuccessItem(created);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page">
      <div className="page-heading"><p className="eyebrow">Create a report</p><h1>Report an Item</h1></div>
      {error && <div className="alert error" role="alert">{error}</div>}
      {successItem && (
        <div className="alert success" role="status">
          Report submitted successfully for <strong>{successItem.itemName}</strong> (Status: {successItem.status}).{' '}
          <Link className="text-button" to={`/items/${successItem._id}`}>View details</Link>
          {' · '}
          <Link className="text-button" to="/browse">Browse all items</Link>
        </div>
      )}
      <ItemForm onSubmit={handleSubmit} submitting={submitting} />
    </section>
  );
}
