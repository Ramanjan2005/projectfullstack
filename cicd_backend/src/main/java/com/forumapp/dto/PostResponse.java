package com.forumapp.dto;

import com.forumapp.model.Post;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class PostResponse {
    private Long id;
    private String title;
    private String content;
    private String category;
    private String authorUsername;
    private Long authorId;
    private Integer upvotes;
    private Integer downvotes;
    private Integer totalVotes;
    private LocalDateTime createdAt;
    private List<ReplyResponse> replies;
    
    public static PostResponse fromPost(Post post) {
        PostResponse response = new PostResponse();
        response.setId(post.getId());
        response.setTitle(post.getTitle());
        response.setContent(post.getContent());
        response.setCategory(post.getCategory());
        response.setAuthorUsername(post.getUser().getUsername());
        response.setAuthorId(post.getUser().getId());
        response.setUpvotes(post.getUpvotes());
        response.setDownvotes(post.getDownvotes());
        response.setTotalVotes(post.getTotalVotes());
        response.setCreatedAt(post.getCreatedAt());
        return response;
    }
}
