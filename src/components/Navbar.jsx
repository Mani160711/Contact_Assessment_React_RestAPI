import { NavLink } from 'react-router-dom';
import { Users, PlusCircle, List } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <Users size={28} />
        <span>Contact Management System</span>
      </NavLink>
      <div className="navbar-nav">
        <NavLink 
          to="/" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          end
        >
          <List size={18} />
          <span>Contact List</span>
        </NavLink>
        <NavLink 
          to="/add" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <PlusCircle size={18} />
          <span>Add Contact</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
