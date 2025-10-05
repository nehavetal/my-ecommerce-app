package com.example.EcommerceFinal.daos;

import com.example.EcommerceFinal.entities.ContactMessage;
import com.example.EcommerceFinal.Repos.ContactRepository;
import com.example.EcommerceFinal.Services.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository 
public class ContactDao implements ContactService {

    @Autowired
    private ContactRepository contactRepository;

    @Override
    public ContactMessage saveMessage(ContactMessage message) {
        if (message == null) return null;
        return contactRepository.save(message);
    }

    @Override
    public List<ContactMessage> getAllMessages() {
        return contactRepository.findAll();
    }
}
