package com.fieldsupply.cart;

import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

@Component
public class ProductCatalog {

    private final Map<String, Product> products = new LinkedHashMap<>();

    public ProductCatalog() {
        add("p1", "FS-014", "Canvas field duffel", "128.00");
        add("p2", "FS-027", "Enamel camp mug", "22.00");
        add("p3", "FS-033", "Trail lantern", "46.00");
        add("p4", "FS-041", "Steel multi-tool", "38.00");
        add("p5", "FS-052", "Insulated bottle", "34.00");
        add("p6", "FS-066", "Camp cutlery set", "19.00");
    }

    private void add(String id, String sku, String name, String price) {
        products.put(id, new Product(id, sku, name, new BigDecimal(price)));
    }

    public Optional<Product> find(String productId) {
        return Optional.ofNullable(products.get(productId));
    }

    public Map<String, Product> all() {
        return products;
    }
}
