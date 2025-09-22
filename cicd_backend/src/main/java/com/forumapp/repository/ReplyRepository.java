package com.forumapp.repository;

import com.forumapp.model.Reply;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReplyRepository extends JpaRepository<Reply, Long> {
    List<Reply> findByPostIdOrderByCreatedAtAsc(Long postId);
    List<Reply> findByUserId(Long userId);
}
