package com.forumapp.controller;

import com.forumapp.dto.CategoryResponse;
import com.forumapp.dto.UserTopicsRequest;
import com.forumapp.model.Category;
import com.forumapp.model.User;
import com.forumapp.service.CategoryService;
import com.forumapp.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*", maxAge = 3600)
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private CategoryService categoryService;
    
    @GetMapping("/{id}/topics")
    public ResponseEntity<?> getUserTopics(@PathVariable Long id) {
        User user = userService.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        
        List<CategoryResponse> categories = user.getCategories().stream()
                .map(CategoryResponse::fromCategory)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(categories);
    }
    
    @PostMapping("/{id}/topics")
    public ResponseEntity<?> updateUserTopics(@PathVariable Long id, 
                                            @Valid @RequestBody UserTopicsRequest request) {
        User user = userService.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        
        // Get categories by IDs
        List<Category> categories = request.getCategoryIds().stream()
                .map(categoryId -> categoryService.findById(categoryId)
                        .orElseThrow(() -> new RuntimeException("Category not found with id: " + categoryId)))
                .collect(Collectors.toList());
        
        // Update user's categories
        user.getCategories().clear();
        user.getCategories().addAll(categories);
        userService.save(user);
        
        List<CategoryResponse> categoryResponses = categories.stream()
                .map(CategoryResponse::fromCategory)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(categoryResponses);
    }
}
