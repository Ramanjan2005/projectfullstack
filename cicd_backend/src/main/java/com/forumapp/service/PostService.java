package com.forumapp.service;

import com.forumapp.dto.PostRequest;
import com.forumapp.dto.PostResponse;
import com.forumapp.dto.ReplyResponse;
import com.forumapp.model.Post;
import com.forumapp.model.User;
import com.forumapp.repository.PostRepository;
import com.forumapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class PostService {
    
    @Autowired
    private PostRepository postRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public PostResponse createPost(PostRequest postRequest, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));
        
        Post post = new Post();
        post.setTitle(postRequest.getTitle());
        post.setContent(postRequest.getContent());
        post.setCategory(postRequest.getCategory());
        post.setUser(user);
        
        Post savedPost = postRepository.save(post);
        return PostResponse.fromPost(savedPost);
    }
    
    public Page<PostResponse> getFeedPosts(Long userId, int page, int size) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        
        List<String> userCategories = user.getCategories().stream()
                .map(category -> category.getName())
                .collect(Collectors.toList());
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Post> posts;
        
        if (userCategories.isEmpty()) {
            // If user has no categories, return all posts
            posts = postRepository.findAll(pageable);
        } else {
            posts = postRepository.findByCategoryInOrderByCreatedAtDesc(userCategories, pageable);
        }
        
        return posts.map(PostResponse::fromPost);
    }
    
    public Page<PostResponse> getTrendingPosts(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Post> posts = postRepository.findTrendingPosts(pageable);
        
        return posts.map(PostResponse::fromPost);
    }
    
    public Page<PostResponse> getPostsByCategory(String category, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Post> posts = postRepository.findByCategoryOrderByCreatedAtDesc(category, pageable);
        
        return posts.map(PostResponse::fromPost);
    }
    
    public Optional<PostResponse> getPostById(Long id) {
        return postRepository.findById(id)
                .map(PostResponse::fromPost);
    }
    
    public void deletePost(Long postId, String username) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found with id: " + postId));
        
        if (!post.getUser().getUsername().equals(username)) {
            throw new RuntimeException("You can only delete your own posts");
        }
        
        postRepository.delete(post);
    }
    
    public List<PostResponse> getPostsByUser(Long userId) {
        List<Post> posts = postRepository.findByUserId(userId);
        return posts.stream()
                .map(PostResponse::fromPost)
                .collect(Collectors.toList());
    }
}
