package com.storyPointing.StoryPointing.dto.login;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor(force = true)
public class RegisterRequest {
	private Long id;
	private String firstName;
	private String userName;
	private String lastName;
	private String emailId;
	private String isAdmin;
	private String isActive;
	private String password;
	private String isSpectator;
}
