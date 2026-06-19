import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/contacts';

const contactService = {
  /**
   * Fetches all contacts from the backend
   * @returns {Promise} Axios response containing array of contacts
   */
  getAllContacts: () => {
    return axios.get(`${BASE_URL}/getContacts`);
  },

  /**
   * Fetches a single contact by its ID
   * @param {number|string} id The contact ID
   * @returns {Promise} Axios response containing the contact object
   */
  getContactById: (id) => {
    return axios.get(`${BASE_URL}/getContacts/${id}`);
  },

  /**
   * Adds a new contact
   * @param {Object} contact The contact payload (contactName, phno)
   * @returns {Promise} Axios response containing the created contact
   */
  addContact: (contact) => {
    return axios.post(`${BASE_URL}/add`, contact);
  },

  /**
   * Updates an existing contact by ID
   * @param {number|string} id The contact ID to update
   * @param {Object} contact The updated contact payload (contactName, phno)
   * @returns {Promise} Axios response containing the updated contact
   */
  updateContact: (id, contact) => {
    return axios.put(`${BASE_URL}/updateContact/${id}`, contact);
  },

  /**
   * Deletes a contact by ID
   * @param {number|string} id The contact ID to delete
   * @returns {Promise} Axios response
   */
  deleteContact: (id) => {
    return axios.delete(`${BASE_URL}/deleteContact/${id}`);
  }
};

export default contactService;
