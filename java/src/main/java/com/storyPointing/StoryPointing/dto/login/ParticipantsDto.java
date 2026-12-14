package com.storyPointing.StoryPointing.dto.login;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor(force = true)
public class ParticipantsDto {
	private Long id;
	private String displayName;
	private String emailId;
	private String isActive;
	private String isSpectator;
}
