package com.storyPointing.StoryPointing.controller;

import static org.springframework.http.MediaType.APPLICATION_JSON_VALUE;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.storyPointing.StoryPointing.dto.game.GameDto;
import com.storyPointing.StoryPointing.dto.global.RestResponse;
import com.storyPointing.StoryPointing.dto.login.UsersDto;
import com.storyPointing.StoryPointing.dto.story.StoryDto;
import com.storyPointing.StoryPointing.entity.PointingLkp;
import com.storyPointing.StoryPointing.service.GameService;
import com.storyPointing.StoryPointing.utils.Enums.ERROR;

@RestController
@CrossOrigin(origins="http://localhost:3000")
@RequestMapping("/game")
public class GameController {
	@Autowired
	private GameService gameService;
	
	@PostMapping(value = "/createGame", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<String> createGame(@RequestBody GameDto request) {
		return new RestResponse<String>(ERROR.OK, gameService.createGame(request));
	}
	
	@PutMapping(value = "/updateGame", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<String> updateGame(@RequestBody GameDto request) {
		return new RestResponse<String>(ERROR.OK, gameService.updateGame(request));
	}
	
	@GetMapping(value = "/fetchGame/{id}", produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<GameDto> fetchGame(@PathVariable("id") Long gameId) {
		return new RestResponse<GameDto>(ERROR.OK, gameService.fetchGame(gameId));
	}
	
	@PostMapping(value = "/fetchGames", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<List<GameDto>> fetchGames(@RequestBody UsersDto usersDto) {
		return new RestResponse<List<GameDto>>(ERROR.OK, gameService.fetchGames(usersDto.getId()));
	}
}
