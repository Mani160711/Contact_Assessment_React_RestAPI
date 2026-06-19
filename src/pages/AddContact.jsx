import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, AlertCircle } from 'lucide-react';
import contactService from '../services/contactService';
import ContactForm from '../components/ContactForm';

const AddContact = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setError('');
    try {
      await contactService.addContact(formData);
      // Redirect to Contact List with success message in state
      navigate('/', { 
        state: { 
          successMessage: `Successfully added contact: ${formData.contactName}` 
        } 
      });
    } catch (err) {
      console.error('Error adding contact:', err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Failed to add contact. Please ensure the backend is available.');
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

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
          <div className="stat-icon-wrapper" style={{ margin: 0 }}>
            <UserPlus size={20} />
          </div>
          <h2 style={{ fontSize: '1.35rem' }}>Create New Contact</h2>
        </div>

        <ContactForm 
          onSubmit={handleSubmit} 
          submitText="Create Contact" 
          isSubmitting={isSubmitting} 
        />
      </div>
    </div>
  );
};

export default AddContact;
