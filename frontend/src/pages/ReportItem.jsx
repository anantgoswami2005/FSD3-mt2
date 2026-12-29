import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

export default function ReportItem() {
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (item) => {
    setSubmitting(true);
    setError('');
    try {
      await createItem(item);
      navigate('/browse');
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
      {error && <div className="alert error">{error}</div>}
      <ItemForm onSubmit={handleSubmit} submitting={submitting} />
    </section>
  );
}
