package com.forumapp.controller;

import com.forumapp.dto.PostRequest;
import com.forumapp.dto.PostResponse;
import com.forumapp.service.PostService;
import com.forumapp.service.ReplyService;
import com.forumapp.service.VoteService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "*", maxAge = 3600)
public class PostController {
    
    @Autowired
    private PostService postService;
    
    @Autowired
    private ReplyService replyService;
    
    @Autowired
    private VoteService voteService;
    
    @PostMapping
    public ResponseEntity<?> createPost(@Valid @RequestBody PostRequest postRequest, 
                                      Authentication authentication) {
        String username = authentication.getName();
        PostResponse post = postService.createPost(postRequest, username);
        return ResponseEntity.ok(post);
    }
    
    @GetMapping("/feed/{userId}")
    public ResponseEntity<?> getFeedPosts(@PathVariable Long userId,
                                        @RequestParam(defaultValue = "0") int page,
                                        @RequestParam(defaultValue = "10") int size) {
        Page<PostResponse> posts = postService.getFeedPosts(userId, page, size);
        return ResponseEntity.ok(posts);
    }
    
    @GetMapping("/trending")
    public ResponseEntity<?> getTrendingPosts(@RequestParam(defaultValue = "0") int page,
                                            @RequestParam(defaultValue = "10") int size) {
        Page<PostResponse> posts = postService.getTrendingPosts(page, size);
        return ResponseEntity.ok(posts);
    }
    
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<?> getPostsByCategory(@PathVariable String categoryId,
                                              @RequestParam(defaultValue = "0") int page,
                                              @RequestParam(defaultValue = "10") int size) {
        Page<PostResponse> posts = postService.getPostsByCategory(categoryId, page, size);
        return ResponseEntity.ok(posts);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getPostById(@PathVariable Long id) {
        return postService.getPostById(id)
                .map(post -> ResponseEntity.ok(post))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePost(@PathVariable Long id, Authentication authentication) {
        String username = authentication.getName();
        postService.deletePost(id, username);
        return ResponseEntity.ok("Post deleted successfully");
    }
    
    @PostMapping("/{id}/replies")
    public ResponseEntity<?> createReply(@PathVariable Long id,
                                       @Valid @RequestBody com.forumapp.dto.ReplyRequest replyRequest,
                                       Authentication authentication) {
        String username = authentication.getName();
        com.forumapp.dto.ReplyResponse reply = replyService.createReply(id, replyRequest, username);
        return ResponseEntity.ok(reply);
    }
    
    @GetMapping("/{id}/replies")
    public ResponseEntity<?> getRepliesByPostId(@PathVariable Long id) {
        return ResponseEntity.ok(replyService.getRepliesByPostId(id));
    }
    
    @PostMapping("/{id}/vote")
    public ResponseEntity<?> votePost(@PathVariable Long id,
                                    @Valid @RequestBody com.forumapp.dto.VoteRequest voteRequest,
                                    Authentication authentication) {
        String username = authentication.getName();
        voteService.votePost(id, voteRequest, username);
        return ResponseEntity.ok("Vote recorded successfully");
    }
}
