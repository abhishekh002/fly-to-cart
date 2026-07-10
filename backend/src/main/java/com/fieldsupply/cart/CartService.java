package com.fieldsupply.cart;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class CartService {

    private final ProductCatalog catalog;
    private final Map<String, CartItem> items = new ConcurrentHashMap<>();

    public CartService(ProductCatalog catalog) {
        this.catalog = catalog;
    }

    public synchronized CartDtos.CartResponse addItem(String productId, int quantity) {
        Product product = catalog.find(productId)
                .orElseThrow(() -> new NoSuchProductException(productId));

        items.merge(
                productId,
                new CartItem(product.getId(), product.getName(), product.getPrice(), quantity),
                (existing, incoming) -> {
                    existing.increment(incoming.getQuantity());
                    return existing;
                }
        );

        return toResponse();
    }

    public synchronized CartDtos.CartResponse removeItem(String productId) {
        items.remove(productId);
        return toResponse();
    }

    public synchronized CartDtos.CartResponse clear() {
        items.clear();
        return toResponse();
    }

    public CartDtos.CartResponse getCart() {
        return toResponse();
    }

    private CartDtos.CartResponse toResponse() {
        List<CartDtos.CartItemResponse> lines = items.values().stream()
                .map(i -> new CartDtos.CartItemResponse(i.getProductId(), i.getName(), i.getPrice(), i.getQuantity(), i.lineTotal()))
                .toList();

        int count = lines.stream().mapToInt(CartDtos.CartItemResponse::quantity).sum();
        BigDecimal total = lines.stream()
                .map(CartDtos.CartItemResponse::lineTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new CartDtos.CartResponse(lines, count, total);
    }
}
