package com.storyPointing.StoryPointing.dto.story;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor(force = true)
public class StoryDto {
	private Long id;
	private Long storyOwnerId;
	private Long gameId;
	private String storyName;
	private String storyDesc;
	private String point;
	private String isActive;
	private String isFinalized;
}
