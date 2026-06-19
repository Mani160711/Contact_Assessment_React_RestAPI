import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { UserPlus, AlertCircle } from 'lucide-react';
import contactService from '../services/contactService';
import ContactForm from '../components/ContactForm';

const EditContact = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Fetch contact data to pre-fill inside useEffect safely
  useEffect(() => {
    let isMounted = true;

    const fetchContact = async () => {
      try {
        const response = await contactService.getContactById(id);
        if (isMounted) {
          if (response.data) {
            setContact(response.data);
          } else {
            setError('Contact details not found in response.');
          }
        }
      } catch (err) {
        console.error('Error loading contact:', err);
        if (isMounted) {
          setError('Failed to fetch contact details. The contact may not exist.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (id) {
      fetchContact();
    } else {
      Promise.resolve().then(() => {
        setLoading(false);
      });
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setError('');
    try {
      await contactService.updateContact(id, formData);
      navigate('/', {
        state: {
          successMessage: `Successfully updated contact: ${formData.contactName}`
        }
      });
    } catch (err) {
      console.error('Error updating contact:', err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Failed to update contact. Please check your network connection.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="main-content" style={{ maxWidth: '600px', margin: '0 auto' }}>
      {error && (
        <div className="alert alert-danger">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {loading && !error ? (
        <div className="card" style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
          <div className="loader-container">
            <div className="spinner"></div>
            <span className="loader-text">Fetching contact details...</span>
          </div>
        </div>
      ) : error && !contact ? (
        <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Could not retrieve contact #{id} information.
          </p>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Back to List
          </button>
        </div>
      ) : (
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
            <div className="stat-icon-wrapper" style={{ margin: 0 }}>
              <UserPlus size={20} style={{ color: 'var(--success)' }} />
            </div>
            <h2 style={{ fontSize: '1.35rem' }}>Edit Contact Details</h2>
          </div>

          <ContactForm
            initialValues={contact}
            onSubmit={handleSubmit}
            submitText="Update Contact"
            isSubmitting={isSubmitting}
          />
        </div>
      )}
    </div>
  );
};

export default EditContact;
