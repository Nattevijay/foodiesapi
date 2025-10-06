package com.example.service;

import com.example.entity.OrderEntity;
import com.example.io.OrderRequest;
import com.example.io.OrderResponse;
import com.example.repository.CartRepository;
import com.example.repository.OrderRepository;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import lombok.AllArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RequiredArgsConstructor
@Service
public class OrderServiceImpl implements OrderService{

    private final OrderRepository orderRepository;
    private final UserService userService;

    private final CartRepository cartRepository;


    @Value("${jwt.razorpay.key}")
    private String RAZORPAY_KEY;
    @Value("${jwt.razorpay.secret}")
    private String RAZORPAY_SECRET;



    @Override
    public OrderResponse createOrderWithPayment(OrderRequest request) throws RazorpayException {
        OrderEntity orderEntity = convertToEntity(request);
        orderEntity = orderRepository.save(orderEntity);

        /*razorpay integration*/
        RazorpayClient razorpayClient = new RazorpayClient(RAZORPAY_KEY, RAZORPAY_SECRET);

        JSONObject orderRequest = new JSONObject();
        orderRequest.put("amount", orderEntity.getAmount() * 100);
        orderRequest.put("currency", "INR");
        orderRequest.put("payment_capture", 1);

        Order razorpayOrder = razorpayClient.orders.create(orderRequest);

        orderEntity.setRazorpayOrderId(razorpayOrder.get("id"));
        String loggedInUserId = userService.findByUserId();
        orderEntity.setUserId(loggedInUserId);
        orderEntity = orderRepository.save(orderEntity);


        return covertToResponse(orderEntity);

    }

    @Override
    public void verifyPayment(Map<String, String> paymentData, String status) {
        String razorpayOrderId = paymentData.get("razorpay_order_id");
        OrderEntity existingOrder = orderRepository.findByRazorpayOrderId(razorpayOrderId)
                 .orElseThrow(()->new RuntimeException("Order not found"));

        existingOrder.setPaymentStatus(status);
        existingOrder.setRazorpaySignature(paymentData.get("razorpay_signature"));
        existingOrder.setRazorpayPaymentId(paymentData.get("razorpay_payment_id"));

        orderRepository.save(existingOrder);

        if ("paid".equalsIgnoreCase(status)) {
            cartRepository.deleteByUserId(existingOrder.getUserId());
        }
    }

    @Override
    public List<OrderResponse> getUserOrders() {
        String loggedInUserId = userService.findByUserId();
        List<OrderEntity> list = orderRepository.findByUserId(loggedInUserId);
        return list.stream().map((entity)-> covertToResponse(entity)).collect(Collectors.toList());
    }

    @Override
    public void removeOrder(String orderId) {
        orderRepository.deleteById(orderId);
    }

    @Override
    public List<OrderResponse> getOrderOfAllUsers() {
        List<OrderEntity> list = orderRepository.findAll();
        return list.stream().map(entity -> covertToResponse(entity)).collect(Collectors.toList());
    }

    @Override
    public void updateOrderStatus(String userId, String status) {
        OrderEntity entity = orderRepository.findById(userId)
                .orElseThrow(()->new RuntimeException("Order not found"));
        entity.setOrderStatus(status);
        orderRepository.save(entity);
    }

    private OrderResponse covertToResponse(OrderEntity orderEntity) {
        return OrderResponse.builder()
                .id(orderEntity.getId())
                .amount(orderEntity.getAmount())
                .userId(orderEntity.getUserId())
                .userAddress(orderEntity.getUserAddress())
                .razorpayOrderId(orderEntity.getRazorpayOrderId())
                .paymentStatus(orderEntity.getPaymentStatus())
                .orderStatus(orderEntity.getOrderStatus())
                .email(orderEntity.getEmail())
                .phoneNumber(orderEntity.getPhoneNumber())
                .orderedItems(orderEntity.getOrderedItems())
                .build();
    }

    private OrderEntity convertToEntity(OrderRequest request) {
        return OrderEntity.builder()
                .userAddress(request.getUserAddress())
                .amount(request.getAmount())
                .orderedItems(request.getOrderedItems())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .orderStatus(request.getOrderStatus())
                .build();
    }
}
