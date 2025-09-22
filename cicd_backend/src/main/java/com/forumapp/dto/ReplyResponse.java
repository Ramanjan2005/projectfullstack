package com.forumapp.dto;

import com.forumapp.model.Reply;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ReplyResponse {
    private Long id;
    private String content;
    private String authorUsername;
    private Long authorId;
    private LocalDateTime createdAt;
    
    public static ReplyResponse fromReply(Reply reply) {
        ReplyResponse response = new ReplyResponse();
        response.setId(reply.getId());
        response.setContent(reply.getContent());
        response.setAuthorUsername(reply.getUser().getUsername());
        response.setAuthorId(reply.getUser().getId());
        response.setCreatedAt(reply.getCreatedAt());
        return response;
    }
}
