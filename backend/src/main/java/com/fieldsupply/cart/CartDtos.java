package com.fieldsupply.cart;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import java.math.BigDecimal;
import java.util.List;

public class CartDtos {

    public static class AddItemRequest {

        @NotBlank
        private String productId;

        @Min(1)
        private int quantity = 1;

        public String getProductId() {
            return productId;
        }

        public void setProductId(String productId) {
            this.productId = productId;
        }

        public int getQuantity() {
            return quantity;
        }

        public void setQuantity(int quantity) {
            this.quantity = quantity;
        }
    }

    public record CartItemResponse(String productId, String name, BigDecimal price, int quantity, BigDecimal lineTotal) {
    }

    public record CartResponse(List<CartItemResponse> items, int itemCount, BigDecimal total) {
    }
}
