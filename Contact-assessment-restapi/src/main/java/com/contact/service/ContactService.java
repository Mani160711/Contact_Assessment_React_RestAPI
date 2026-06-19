package com.contact.service;

import java.util.List;

import com.contact.entity.Contact;

public interface ContactService {

	Contact saveContact(Contact contact);
	List<Contact> getContacts();
	Contact updateContact(Integer id,Contact updatedContact);
	void deleteContact(Integer id);
	Contact getContactById(Integer id);
}
