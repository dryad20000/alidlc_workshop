package com.tableorder.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "order_items")
@Getter
@Setter
public class OrderItem {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderItemId;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "menu_id", nullable = false)
    private Menu menu;
    
    @Column(nullable = false, length = 200)
    private String menuName;
    
    @Column(nullable = false)
    private Integer quantity;
    
    @Column(nullable = false)
    private Integer unitPrice;
    
    @Column(nullable = false)
    private Integer subtotal;
    
    // Helper method
    public void calculateSubtotal() {
        this.subtotal = this.quantity * this.unitPrice;
    }
    
    @PrePersist
    @PreUpdate
    public void prePersist() {
        calculateSubtotal();
    }
}
