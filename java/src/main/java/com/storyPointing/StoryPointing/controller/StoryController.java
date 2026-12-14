package com.storyPointing.StoryPointing.controller;

import static org.springframework.http.MediaType.APPLICATION_JSON_VALUE;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.storyPointing.StoryPointing.dto.global.RestResponse;
import com.storyPointing.StoryPointing.dto.story.StoryDto;
import com.storyPointing.StoryPointing.dto.transaction.TransactionDto;
import com.storyPointing.StoryPointing.service.StoryService;
import com.storyPointing.StoryPointing.utils.Enums.ERROR;

@RestController
@CrossOrigin(origins="http://localhost:3000")
@RequestMapping("/story")
public class StoryController {
	@Autowired
	private StoryService storyService;
	
	@PostMapping(value = "/createStory", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<String> createStory(@RequestBody StoryDto request) {
		return new RestResponse<String>(ERROR.OK, storyService.createStory(request));
	}
	
	@PostMapping(value = "/createBulkStories", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<String> resetPoints(@RequestBody List<StoryDto> request) {
		return new RestResponse<String>(ERROR.OK, storyService.createBulkStories(request));
	}
	
	@PutMapping(value = "/updateStory", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<String> updateStory(@RequestBody StoryDto request) {
		return new RestResponse<String>(ERROR.OK, storyService.updateStory(request));
	}
	
	@PostMapping(value = "/fetchStories", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<List<StoryDto>> fetchGames(@RequestBody StoryDto storyDto) {
		return new RestResponse<List<StoryDto>>(ERROR.OK, storyService.fetchStories(storyDto.getGameId()));
	}
}
