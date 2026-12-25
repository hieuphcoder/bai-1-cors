package com.debugcunghieu.corsdemo.controller;

import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;

//@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final AtomicLong idGenerator = new AtomicLong(100);
    private final List<OrderResponse> orders = new CopyOnWriteArrayList<>(List.of(
            new OrderResponse(100L, "Bàn phím cơ Keychron", 1, "PAID", Instant.now().toString())
    ));

    @GetMapping
    public List<OrderResponse> getOrders() {
        return orders;
    }

    @PostMapping
    public OrderResponse createOrder(@RequestBody CreateOrderRequest request) {
        OrderResponse order = new OrderResponse(
                idGenerator.incrementAndGet(),
                request.productName(),
                request.quantity(),
                "CREATED",
                Instant.now().toString()
        );
        orders.add(order);
        return order;
    }

    public record CreateOrderRequest(String productName, int quantity) {}

    public record OrderResponse(Long id, String productName, int quantity, String status, String createdAt) {}
}
