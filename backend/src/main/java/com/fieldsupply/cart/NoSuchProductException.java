package com.fieldsupply.cart;

public class NoSuchProductException extends RuntimeException {

    public NoSuchProductException(String productId) {
        super("No product with id " + productId);
    }
}
