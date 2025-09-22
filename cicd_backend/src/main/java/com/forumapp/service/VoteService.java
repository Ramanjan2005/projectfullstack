package com.forumapp.service;

import com.forumapp.dto.VoteRequest;
import com.forumapp.model.Post;
import com.forumapp.model.User;
import com.forumapp.model.Vote;
import com.forumapp.repository.PostRepository;
import com.forumapp.repository.UserRepository;
import com.forumapp.repository.VoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class VoteService {
    
    @Autowired
    private VoteRepository voteRepository;
    
    @Autowired
    private PostRepository postRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public void votePost(Long postId, VoteRequest voteRequest, String username) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found with id: " + postId));
        
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));
        
        // Check if user already voted on this post
        Vote existingVote = voteRepository.findByUserIdAndPostId(user.getId(), postId).orElse(null);
        
        if (existingVote != null) {
            // Update existing vote
            if (existingVote.getType() == voteRequest.getType()) {
                // Same vote type - remove the vote
                voteRepository.delete(existingVote);
                updatePostVoteCounts(post, existingVote.getType(), false);
            } else {
                // Different vote type - update the vote
                Vote.VoteType oldType = existingVote.getType();
                existingVote.setType(voteRequest.getType());
                voteRepository.save(existingVote);
                updatePostVoteCounts(post, oldType, false);
                updatePostVoteCounts(post, voteRequest.getType(), true);
            }
        } else {
            // Create new vote
            Vote vote = new Vote();
            vote.setType(voteRequest.getType());
            vote.setUser(user);
            vote.setPost(post);
            voteRepository.save(vote);
            updatePostVoteCounts(post, voteRequest.getType(), true);
        }
    }
    
    private void updatePostVoteCounts(Post post, Vote.VoteType voteType, boolean isAdd) {
        int change = isAdd ? 1 : -1;
        
        if (voteType == Vote.VoteType.UPVOTE) {
            post.setUpvotes(post.getUpvotes() + change);
        } else {
            post.setDownvotes(post.getDownvotes() + change);
        }
        
        postRepository.save(post);
    }
    
    public long getUpvoteCount(Long postId) {
        return voteRepository.countByPostIdAndType(postId, Vote.VoteType.UPVOTE);
    }
    
    public long getDownvoteCount(Long postId) {
        return voteRepository.countByPostIdAndType(postId, Vote.VoteType.DOWNVOTE);
    }
}
