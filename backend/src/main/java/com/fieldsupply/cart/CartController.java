package com.fieldsupply.cart;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class CartController {

    private final CartService cartService;
    private final ProductCatalog catalog;

    public CartController(CartService cartService, ProductCatalog catalog) {
        this.cartService = cartService;
        this.catalog = catalog;
    }

    @GetMapping("/products")
    public Collection<Product> listProducts() {
        return catalog.all().values();
    }

    @GetMapping("/cart")
    public CartDtos.CartResponse getCart() {
        return cartService.getCart();
    }

    @PostMapping("/cart/items")
    public CartDtos.CartResponse addItem(@Valid @RequestBody CartDtos.AddItemRequest request) {
        return cartService.addItem(request.getProductId(), request.getQuantity());
    }

    @DeleteMapping("/cart/items/{productId}")
    public CartDtos.CartResponse removeItem(@PathVariable String productId) {
        return cartService.removeItem(productId);
    }

    @DeleteMapping("/cart")
    public CartDtos.CartResponse clearCart() {
        return cartService.clear();
    }

    @ExceptionHandler(NoSuchProductException.class)
    public ResponseEntity<String> handleNoSuchProduct(NoSuchProductException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
    }
}
