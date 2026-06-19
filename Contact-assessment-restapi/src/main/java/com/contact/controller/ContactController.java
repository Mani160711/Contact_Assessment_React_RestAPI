package com.contact.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.contact.entity.Contact;
import com.contact.service.ContactService;


@CrossOrigin("*")
@RestController
@RequestMapping("/api/contacts")
public class ContactController {
	
	@Autowired
	ContactService cservice;
	@PostMapping("/add")
	public Contact addContact(@RequestBody Contact contact){
		return cservice.saveContact(contact);
	}
	@GetMapping("/getContacts")
	public List<Contact> getContacts(){
		return cservice.getContacts();
	}
	@PutMapping("/updateContact/{id}")
	public Contact updateBook(@PathVariable Integer id,@RequestBody Contact updatedContact) {
		return cservice.updateContact(id, updatedContact);
	}
	@DeleteMapping("/deleteContact/{id}")
	public String deleteContatct(@PathVariable Integer id) {
		cservice.deleteContact(id);
		return "Contact Successfully deleted";
	}
	@GetMapping("/getContacts/{id}")
	public Contact getContactById(@PathVariable Integer id) {
		return cservice.getContactById(id);
	}
}
