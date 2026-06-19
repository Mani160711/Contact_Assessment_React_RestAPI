import { useState, useEffect } from 'react';
import { User, Phone, AlertCircle, Save, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ContactForm = ({ initialValues, onSubmit, submitText = 'Save Contact', isSubmitting = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    contactName: '',
    phno: ''
  });

  const [errors, setErrors] = useState({
    contactName: '',
    phno: ''
  });

  const [touched, setTouched] = useState({
    contactName: false,
    phno: false
  });

  // Load initial values if updating (Edit Mode)
  useEffect(() => {
    if (initialValues) {
      Promise.resolve().then(() => {
        setFormData({
          contactName: initialValues.contactName || '',
          phno: initialValues.phno ? initialValues.phno.toString() : ''
        });
      });
    }
  }, [initialValues]);

  // Validate fields in real-time
  const validateField = (name, value) => {
    let error = '';
    
    if (name === 'contactName') {
      if (!value.trim()) {
        error = 'Contact name is required';
      } else if (value.trim().length < 3) {
        error = 'Name must be at least 3 characters long';
      }
    }

    if (name === 'phno') {
      if (!value.trim()) {
        error = 'Phone number is required';
      } else if (!/^\d{10}$/.test(value.trim())) {
        error = 'Phone number must contain exactly 10 digits';
      }
    }

    setErrors(prev => ({ ...prev, [name]: error }));
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // For phone number, only allow numeric digits
    if (name === 'phno' && value !== '' && !/^\d+$/.test(value)) {
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Trigger validation for all fields
    const nameError = validateField('contactName', formData.contactName);
    const phoneError = validateField('phno', formData.phno);
    
    setTouched({ contactName: true, phno: true });

    if (nameError || phoneError) {
      return; // Stop if errors exist
    }

    // Convert phno to a Long (number in JS)
    const submitData = {
      ...formData,
      phno: parseInt(formData.phno, 10)
    };

    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label className="form-label" htmlFor="contactName">
          <User size={16} />
          <span>Contact Name</span>
        </label>
        <div className="form-input-wrapper">
          <input
            id="contactName"
            type="text"
            name="contactName"
            className={`form-control ${touched.contactName && errors.contactName ? 'is-invalid' : ''}`}
            placeholder="Enter contact name"
            value={formData.contactName}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isSubmitting}
          />
          <User className="form-input-icon" />
        </div>
        {touched.contactName && errors.contactName && (
          <div className="invalid-feedback">
            <AlertCircle size={14} />
            <span>{errors.contactName}</span>
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="phno">
          <Phone size={16} />
          <span>Phone Number</span>
        </label>
        <div className="form-input-wrapper">
          <input
            id="phno"
            type="text"
            name="phno"
            maxLength={10}
            className={`form-control ${touched.phno && errors.phno ? 'is-invalid' : ''}`}
            placeholder="Enter 10-digit phone number"
            value={formData.phno}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isSubmitting}
          />
          <Phone className="form-input-icon" />
        </div>
        {touched.phno && errors.phno && (
          <div className="invalid-feedback">
            <AlertCircle size={14} />
            <span>{errors.phno}</span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
        <button
          type="submit"
          className="btn btn-primary"
          style={{ flex: 1 }}
          disabled={isSubmitting}
        >
          <Save size={18} />
          <span>{isSubmitting ? 'Saving...' : submitText}</span>
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/')}
          disabled={isSubmitting}
        >
          <X size={18} />
          <span>Cancel</span>
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
