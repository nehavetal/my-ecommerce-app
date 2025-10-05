package com.example.EcommerceFinal.daos;

import com.example.EcommerceFinal.entities.Admin;
import com.example.EcommerceFinal.Repos.Adminrepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.Collections;
import java.util.List;

@Repository
public class Admindao {

    @Autowired
    private Adminrepo adminrepo;

    public List<Admin> getAllAdmins() {
        List<Admin> admins = adminrepo.findAll();
        return admins != null ? admins : Collections.emptyList();
    }

    public Admin getAdminById(Long id) {
        if (id == null) return null;
        return adminrepo.findById(id).orElse(null);
    }

    public Admin saveAdmin(Admin admin) {
        if (admin == null) return null;
        return adminrepo.save(admin);
    }

    public boolean deleteAdmin(Long id) {
        if (id == null) return false;
        if (adminrepo.existsById(id)) {
            adminrepo.deleteById(id);
            return true;
        }
        return false;
    }

    public Admin getAdminByEmail(String email) {
        if (email == null || email.isBlank()) return null;
        return adminrepo.findByEmail(email);
    }
}
