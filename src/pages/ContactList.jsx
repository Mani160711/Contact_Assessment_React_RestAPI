import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Plus, AlertCircle, RefreshCw, HelpCircle, Users, CheckCircle } from 'lucide-react';
import contactService from '../services/contactService';
import ContactTable from '../components/ContactTable';

const ContactList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState({ message: '', type: '' });
  
  // Custom delete modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Trigger temporary success/error notification
  const triggerNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: '', type: '' });
    }, 4000);
  };

  // Fetch all contacts (for initial load and location state updates)
  useEffect(() => {
    let isMounted = true;

    if (location.state?.successMessage) {
      const msg = location.state.successMessage;
      Promise.resolve().then(() => {
        triggerNotification(msg);
      });
      window.history.replaceState({}, document.title);
    }

    const loadContacts = async () => {
      try {
        const response = await contactService.getAllContacts();
        if (isMounted) {
          setContacts(response.data || []);
        }
      } catch (err) {
        console.error('Error fetching contacts:', err);
        if (isMounted) {
          setError('Could not connect to the backend server. Please verify it is running on http://localhost:8080.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadContacts();

    return () => {
      isMounted = false;
    };
  }, [location]);

  // Action to retry fetching contacts (manual click trigger - sync state is fine)
  const handleRetry = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await contactService.getAllContacts();
      setContacts(response.data || []);
    } catch (err) {
      console.error('Retry error:', err);
      setError('Could not connect to the backend server. Please verify it is running on http://localhost:8080.');
    } finally {
      setLoading(false);
    }
  };

  // Navigate to View/Edit pages
  const handleView = (id) => navigate(`/view/${id}`);
  const handleEdit = (id) => navigate(`/edit/${id}`);

  // Trigger custom confirmation modal
  const handleDeleteClick = (contact) => {
    setContactToDelete(contact);
    setShowDeleteModal(true);
  };

  // Perform delete request
  const confirmDelete = async () => {
    if (!contactToDelete) return;
    setIsDeleting(true);
    try {
      await contactService.deleteContact(contactToDelete.contactId);
      triggerNotification(`Successfully deleted contact: ${contactToDelete.contactName}`);
      setShowDeleteModal(false);
      setContactToDelete(null);
      // Refresh list after deletion
      setLoading(true);
      const response = await contactService.getAllContacts();
      setContacts(response.data || []);
    } catch (err) {
      console.error('Error deleting contact:', err);
      triggerNotification('Failed to delete the contact. Please try again.', 'danger');
    } finally {
      setIsDeleting(false);
      setLoading(false);
    }
  };

  // Filter contacts by name in real-time
  const filteredContacts = contacts.filter((c) =>
    c.contactName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="main-content">
      {/* Notifications */}
      {notification.message && (
        <div className={`alert alert-${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Statistics Section */}
      {!loading && !error && (
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <Users size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-label">Total Contacts</span>
              <span className="stat-value">{contacts.length}</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Table Card */}
      <div className="card">
        <div className="card-header-actions">
          <h2>Contacts Database</h2>
          
          <div style={{ display: 'flex', gap: '1rem', flex: 1, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            {/* Search Box */}
            <div className="search-wrapper">
              <Search className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search contacts by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Quick Add Button */}
            <button className="btn btn-primary" onClick={() => navigate('/add')}>
              <Plus size={18} />
              <span>Add New Contact</span>
            </button>
          </div>
        </div>

        {/* Loading Spinner State */}
        {loading && (
          <div className="loader-container">
            <div className="spinner"></div>
            <span className="loader-text">Loading contacts database...</span>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div className="alert alert-danger" style={{ display: 'inline-flex', marginBottom: '1.5rem' }}>
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
            <div>
              <button className="btn btn-secondary" onClick={handleRetry}>
                <RefreshCw size={16} style={{ marginRight: '0.5rem' }} />
                <span>Retry Connection</span>
              </button>
            </div>
          </div>
        )}

        {/* Table / Empty State */}
        {!loading && !error && (
          <>
            {contacts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <Users size={32} />
                </div>
                <h3>No Contacts Yet</h3>
                <p>Start organizing your network by adding your first contact record.</p>
                <button className="btn btn-primary" onClick={() => navigate('/add')}>
                  <Plus size={16} />
                  <span>Create Contact</span>
                </button>
              </div>
            ) : filteredContacts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <HelpCircle size={32} />
                </div>
                <h3>No Matches Found</h3>
                <p>We couldn't find any contacts matching "{searchQuery}"</p>
                <button className="btn btn-secondary" onClick={() => setSearchQuery('')}>
                  Clear Search
                </button>
              </div>
            ) : (
              <ContactTable
                contacts={filteredContacts}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
              />
            )}
          </>
        )}
      </div>

      {/* Custom Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-icon">
              <AlertCircle size={32} />
            </div>
            <h3 className="modal-title">Delete Contact</h3>
            <p className="modal-description">
              Are you sure you want to delete <strong>{contactToDelete?.contactName}</strong>? 
              This action is permanent and cannot be undone.
            </p>
            <div className="modal-actions">
              <button 
                className="btn btn-secondary" 
                onClick={() => {
                  setShowDeleteModal(false);
                  setContactToDelete(null);
                }}
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button 
                className="btn" 
                style={{ backgroundColor: 'var(--danger)', color: 'white' }}
                onClick={confirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactList;
