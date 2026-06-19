import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, User, Phone, Hash, AlertCircle, Edit } from 'lucide-react';
import contactService from '../services/contactService';

const ViewContact = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch contact by ID inside useEffect safely
  useEffect(() => {
    let isMounted = true;

    const fetchContact = async () => {
      try {
        const response = await contactService.getContactById(id);
        if (isMounted) {
          if (response.data) {
            setContact(response.data);
          } else {
            setError('Contact details not found in database.');
          }
        }
      } catch (err) {
        console.error('Error fetching contact:', err);
        if (isMounted) {
          setError('Failed to fetch contact details. It might have been deleted or doesn\'t exist.');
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

  // Helper to get initials from contact name
  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.trim().split(/\s+/);
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  return (
    <div className="main-content">
      {error && (
        <div className="alert alert-danger" style={{ maxWidth: '500px', margin: '0 auto' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {loading && !error ? (
        <div className="card" style={{ maxWidth: '500px', margin: '0 auto', padding: '3rem' }}>
          <div className="loader-container">
            <div className="spinner"></div>
            <span className="loader-text">Loading contact record...</span>
          </div>
        </div>
      ) : error && !contact ? (
        <div className="card" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center', padding: '2.5rem' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Could not retrieve contact #{id} information.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            <ArrowLeft size={16} />
            <span>Back to List</span>
          </button>
        </div>
      ) : (
        <div className="card detail-card">
          {/* Avatar circle */}
          <div className="detail-avatar">
            {getInitials(contact.contactName)}
          </div>

          <h2 style={{ marginBottom: '0.25rem', fontSize: '1.6rem' }}>{contact.contactName}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Contact Profile Record
          </p>

          <div className="detail-info">
            <div className="detail-row">
              <div className="detail-label">
                <Hash size={16} />
                <span>Contact ID</span>
              </div>
              <div className="detail-value">#{contact.contactId}</div>
            </div>

            <div className="detail-row">
              <div className="detail-label">
                <User size={16} />
                <span>Full Name</span>
              </div>
              <div className="detail-value">{contact.contactName}</div>
            </div>

            <div className="detail-row">
              <div className="detail-label">
                <Phone size={16} />
                <span>Phone Number</span>
              </div>
              <div className="detail-value" style={{ fontFamily: 'var(--mono)' }}>
                {contact.phno}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
            <button 
              className="btn btn-secondary" 
              onClick={() => navigate('/')} 
              style={{ flex: 1 }}
            >
              <ArrowLeft size={16} />
              <span>Back to List</span>
            </button>
            <button 
              className="btn btn-primary" 
              onClick={() => navigate(`/edit/${contact.contactId}`)}
              style={{ flex: 1 }}
            >
              <Edit size={16} />
              <span>Edit Contact</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewContact;
