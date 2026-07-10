package com.fieldsupply.cart;

import java.math.BigDecimal;

public class CartItem {

    private final String productId;
    private final String name;
    private final BigDecimal price;
    private int quantity;

    public CartItem(String productId, String name, BigDecimal price, int quantity) {
        this.productId = productId;
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    public String getProductId() {
        return productId;
    }

    public String getName() {
        return name;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public int getQuantity() {
        return quantity;
    }

    public void increment(int amount) {
        this.quantity += amount;
    }

    public BigDecimal lineTotal() {
        return price.multiply(BigDecimal.valueOf(quantity));
    }
}
