package com.forumapp.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class UserTopicsRequest {
    @NotNull
    private List<Long> categoryIds;
}
