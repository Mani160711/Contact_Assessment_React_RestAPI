package com.contact.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.contact.entity.Contact;
import com.contact.repo.ContactRepo;

@Service
public class ContactServiceImpl implements ContactService {

	@Autowired
	ContactRepo crepo;
	@Override
	public Contact saveContact(Contact contact) {
		return crepo.save(contact);
	}

	@Override
	public List<Contact> getContacts() {
		
		return crepo.findAll();
	}

	@Override
	public Contact updateContact(Integer id, Contact updatedContact) {
		Contact existingContact=crepo.findById(id).orElse(null);
		if(existingContact!=null) {
			existingContact.setContactName(updatedContact.getContactName());
			existingContact.setPhno(updatedContact.getPhno());
			return crepo.save(existingContact);
		}
		return null;
		
	}

	@Override
	public void deleteContact(Integer id) {
		crepo.deleteById(id);
	}

	@Override
	public Contact getContactById(Integer id) {
		// TODO Auto-generated method stub
		return crepo.findById(id).orElse(null);
	} 
	

}
