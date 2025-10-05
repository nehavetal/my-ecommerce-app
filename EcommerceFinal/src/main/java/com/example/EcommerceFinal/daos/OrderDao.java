package com.example.EcommerceFinal.daos;

import com.example.EcommerceFinal.entities.Order;
import org.springframework.stereotype.Repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import java.util.List;

@Repository
@Transactional
public class OrderDao {

    @PersistenceContext
    private EntityManager entityManager;

    // Save a new order
    public Order save(Order order) {
        if (order == null) return null;
        entityManager.persist(order);
        return order;
    }

    // Get all orders
    public List<Order> getAllOrders() {
        return entityManager.createQuery("SELECT o FROM Order o", Order.class)
                            .getResultList();
    }

    // Get order by ID
    public Order getOrderById(Long id) {
        if (id == null) return null;
        return entityManager.find(Order.class, id);
    }

    // Optional: delete order by ID
    public boolean deleteOrder(Long id) {
        if (id == null) return false;
        Order order = getOrderById(id);
        if (order != null) {
            entityManager.remove(order);
            return true;
        }
        return false;
    }
}
