package com.bank.service;

import com.bank.dto.ContactRequest;
import com.bank.entity.ContactMessage;
import com.bank.repository.ContactRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

	@Autowired
    private  ContactRepository contactRepo;

    public ContactMessage saveMessage(ContactRequest request) {

        ContactMessage contactMessage = new ContactMessage(
                request.getName().trim(),
                request.getEmail().trim(),
                request.getSubject().trim(),
                request.getMessage().trim()
        );

        return contactRepo.save(contactMessage);
    }
}