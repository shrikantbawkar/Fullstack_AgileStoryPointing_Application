package com.storyPointing.StoryPointing.controller;

import static org.springframework.http.MediaType.APPLICATION_JSON_VALUE;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.storyPointing.StoryPointing.dto.game.GameDto;
import com.storyPointing.StoryPointing.dto.global.RestResponse;
import com.storyPointing.StoryPointing.dto.login.ParticipantsDto;
import com.storyPointing.StoryPointing.dto.login.RegisterRequest;
import com.storyPointing.StoryPointing.dto.login.UsersDto;
import com.storyPointing.StoryPointing.service.LoginService;
import com.storyPointing.StoryPointing.utils.Enums.ERROR;
@RestController
@CrossOrigin(origins="http://localhost:3000")
@RequestMapping("/auth")
public class LoginController {
	@Autowired
	private LoginService loginService;
	
	// private final Logger log = LoggerFactory.getLogger(CORSConfiguration.class);

	@PostMapping(value = "/register", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<String> registerUser(@RequestBody RegisterRequest request) {
		// log.info("@@@@@$$$$$$$$$$$$$$$@@@@@ init -> {}", request);
		return new RestResponse<String>(ERROR.OK, loginService.registerUser(request));
	}

	@PostMapping(value = "/login", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<UsersDto> login(@RequestBody RegisterRequest request) {
		return new RestResponse<UsersDto>(ERROR.OK, loginService.loginUser(request));
	}

	@PostMapping(value = "/loginParticipant", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<ParticipantsDto> loginParticipant(@RequestBody ParticipantsDto request) {
		return new RestResponse<ParticipantsDto>(ERROR.OK, loginService.loginParticipant(request));
	}
	
	@PutMapping(value = "/inActivateParticipant", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<ParticipantsDto> inActivateParticipant(@RequestBody ParticipantsDto request) {
		return new RestResponse<ParticipantsDto>(ERROR.OK, loginService.inActivateParticipant(request));
	}
	
	@PutMapping(value = "/activateUser", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<String> activateUser(@RequestBody RegisterRequest request) {
		return new RestResponse<String>(ERROR.OK, loginService.activateUser(request));
	}
	
}
