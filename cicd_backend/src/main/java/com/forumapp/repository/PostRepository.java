package com.forumapp.repository;

import com.forumapp.model.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    
    @Query("SELECT p FROM Post p WHERE p.category IN :categories ORDER BY p.createdAt DESC")
    Page<Post> findByCategoryInOrderByCreatedAtDesc(@Param("categories") List<String> categories, Pageable pageable);
    
    @Query("SELECT p FROM Post p ORDER BY (p.upvotes - p.downvotes) DESC, p.createdAt DESC")
    Page<Post> findTrendingPosts(Pageable pageable);
    
    Page<Post> findByCategoryOrderByCreatedAtDesc(String category, Pageable pageable);
    
    List<Post> findByUserId(Long userId);
    
    Page<Post> findAll(Pageable pageable);
}
