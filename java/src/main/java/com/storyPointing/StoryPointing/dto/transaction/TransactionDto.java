package com.storyPointing.StoryPointing.dto.transaction;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor(force = true)
public class TransactionDto {
	private Long id;
	private Long gameId;
	private Long storyId;
	private Long participantId;
	private String point;
}
