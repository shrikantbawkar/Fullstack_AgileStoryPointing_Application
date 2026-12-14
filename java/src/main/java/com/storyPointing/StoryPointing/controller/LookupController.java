package com.storyPointing.StoryPointing.controller;

import static org.springframework.http.MediaType.APPLICATION_JSON_VALUE;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.storyPointing.StoryPointing.dto.global.RestResponse;
import com.storyPointing.StoryPointing.entity.PointingLkp;
import com.storyPointing.StoryPointing.service.LookupService;
import com.storyPointing.StoryPointing.utils.Enums.ERROR;

@RestController
@CrossOrigin(origins="http://localhost:3000")
@RequestMapping("/lookup")
public class LookupController {
	@Autowired
	private LookupService lookupService;
	
	@GetMapping(value = "/points", produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<List<PointingLkp>> fetchPointingLkp() {
		return new RestResponse<List<PointingLkp>>(ERROR.OK, lookupService.fetchPointingLkp());
	}
}
