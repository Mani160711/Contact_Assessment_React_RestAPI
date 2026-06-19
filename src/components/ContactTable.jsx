import { Eye, Edit2, Trash2, Phone, Hash, User } from 'lucide-react';

const ContactTable = ({ contacts, onView, onEdit, onDelete }) => {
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
    <div className="table-responsive">
      <table className="contact-table">
        <thead>
          <tr>
            <th>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Hash size={14} />
                <span>Contact ID</span>
              </div>
            </th>
            <th>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={14} />
                <span>Contact Name</span>
              </div>
            </th>
            <th>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={14} />
                <span>Phone Number</span>
              </div>
            </th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.contactId}>
              <td style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
                #{contact.contactId}
              </td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div className="contact-avatar">
                    {getInitials(contact.contactName)}
                  </div>
                  <span style={{ fontWeight: 500 }}>{contact.contactName}</span>
                </div>
              </td>
              <td>
                <span style={{ fontFamily: 'var(--mono)', letterSpacing: '0.05em' }}>
                  {contact.phno}
                </span>
              </td>
              <td>
                <div className="btn-group" style={{ justifyContent: 'flex-end' }}>
                  <button
                    className="btn btn-icon btn-view"
                    title="View Contact"
                    onClick={() => onView(contact.contactId)}
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    className="btn btn-icon btn-edit"
                    title="Edit Contact"
                    onClick={() => onEdit(contact.contactId)}
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    className="btn btn-icon btn-delete"
                    title="Delete Contact"
                    onClick={() => onDelete(contact)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContactTable;
