package com.forumapp.dto;

import com.forumapp.model.Vote;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class VoteRequest {
    @NotNull
    private Vote.VoteType type;
}
