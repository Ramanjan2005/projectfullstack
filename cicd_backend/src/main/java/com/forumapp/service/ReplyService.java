package com.forumapp.service;

import com.forumapp.dto.ReplyRequest;
import com.forumapp.dto.ReplyResponse;
import com.forumapp.model.Post;
import com.forumapp.model.Reply;
import com.forumapp.model.User;
import com.forumapp.repository.PostRepository;
import com.forumapp.repository.ReplyRepository;
import com.forumapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ReplyService {
    
    @Autowired
    private ReplyRepository replyRepository;
    
    @Autowired
    private PostRepository postRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public ReplyResponse createReply(Long postId, ReplyRequest replyRequest, String username) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found with id: " + postId));
        
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));
        
        Reply reply = new Reply();
        reply.setContent(replyRequest.getContent());
        reply.setPost(post);
        reply.setUser(user);
        
        Reply savedReply = replyRepository.save(reply);
        return ReplyResponse.fromReply(savedReply);
    }
    
    public List<ReplyResponse> getRepliesByPostId(Long postId) {
        List<Reply> replies = replyRepository.findByPostIdOrderByCreatedAtAsc(postId);
        return replies.stream()
                .map(ReplyResponse::fromReply)
                .collect(Collectors.toList());
    }
    
    public List<ReplyResponse> getRepliesByUserId(Long userId) {
        List<Reply> replies = replyRepository.findByUserId(userId);
        return replies.stream()
                .map(ReplyResponse::fromReply)
                .collect(Collectors.toList());
    }
}
