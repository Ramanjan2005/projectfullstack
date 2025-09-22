package com.forumapp.config;

import com.forumapp.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CategoryService categoryService;

    @Override
    public void run(String... args) {
        initializeCategories();
    }

    private void initializeCategories() {
        String[] categoryNames = {
                "Adventure", "Travel", "Fashion", "Gaming", "Tech",
                "Food", "Sports", "Music", "Art", "Books",
                "Movies", "Photography", "Fitness", "Health", "Education",
                "Business", "Finance", "Science", "Nature", "Lifestyle"
        };

        for (String categoryName : categoryNames) {
            if (!categoryService.findByName(categoryName).isPresent()) {
                categoryService.createCategory(categoryName);
                System.out.println("Created category: " + categoryName);
            }
        }
    }
}
