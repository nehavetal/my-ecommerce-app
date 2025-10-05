package com.example.EcommerceFinal.Services;

import com.example.EcommerceFinal.entities.ContactMessage;
import java.util.List;

public interface ContactService {
    ContactMessage saveMessage(ContactMessage message);
    List<ContactMessage> getAllMessages();
}
