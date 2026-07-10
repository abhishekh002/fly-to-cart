package com.fieldsupply.cart;

import java.math.BigDecimal;

public class Product {

    private final String id;
    private final String sku;
    private final String name;
    private final BigDecimal price;

    public Product(String id, String sku, String name, BigDecimal price) {
        this.id = id;
        this.sku = sku;
        this.name = name;
        this.price = price;
    }

    public String getId() {
        return id;
    }

    public String getSku() {
        return sku;
    }

    public String getName() {
        return name;
    }

    public BigDecimal getPrice() {
        return price;
    }
}
