package com.storyPointing.StoryPointing.dto.game;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor(force = true)
public class GameDto {
	private Long id;
	private Long gameOwnerId;
	private String gameName;
	private String gameDesc;
	private Long velocity;
	private String pointingTypeCode;
	private Long selectedStoryToPoint;
	private String isCardFlipped;
	private String isActive;
	private String isFinalized;
}
