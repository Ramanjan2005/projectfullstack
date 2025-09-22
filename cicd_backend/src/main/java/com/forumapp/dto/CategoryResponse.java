package com.forumapp.dto;

import com.forumapp.model.Category;
import lombok.Data;

@Data
public class CategoryResponse {
    private Long id;
    private String name;
    
    public static CategoryResponse fromCategory(Category category) {
        CategoryResponse response = new CategoryResponse();
        response.setId(category.getId());
        response.setName(category.getName());
        return response;
    }
}
