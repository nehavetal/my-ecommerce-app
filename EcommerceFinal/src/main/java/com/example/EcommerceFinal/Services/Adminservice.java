package com.example.EcommerceFinal.Services;

import com.example.EcommerceFinal.entities.Admin;
import java.util.List;

public interface Adminservice {

    List<Admin> getAllAdmins();

    Admin getAdminById(Long id);

    Admin createAdmin(Admin admin);

    Admin updateAdmin(Long id, Admin admin);

    void deleteAdmin(Long id);

    Admin getAdminByEmail(String email);

    boolean checkAdminExists(String email);
}
