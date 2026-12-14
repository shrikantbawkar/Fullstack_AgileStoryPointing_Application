package com.storyPointing.StoryPointing.controller;

import static org.springframework.http.MediaType.APPLICATION_JSON_VALUE;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.storyPointing.StoryPointing.dto.global.RestResponse;
import com.storyPointing.StoryPointing.dto.login.ParticipantsDetailDto;
import com.storyPointing.StoryPointing.dto.transaction.TransactionDto;
import com.storyPointing.StoryPointing.service.TransactionService;
import com.storyPointing.StoryPointing.utils.Enums.ERROR;

@RestController
@CrossOrigin(origins="http://localhost:3000")
@RequestMapping("/transaction")
public class TransactionController {
	@Autowired
	private TransactionService transactionService;
	
	@PostMapping(value = "/addPoint", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<String> addPoint(@RequestBody TransactionDto request) {
		return new RestResponse<String>(ERROR.OK, transactionService.addTransaction(request));
	}
	
	@PostMapping(value = "/resetPoints", consumes = { APPLICATION_JSON_VALUE }, produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<String> resetPoints(@RequestBody List<TransactionDto> request) {
		return new RestResponse<String>(ERROR.OK, transactionService.resetPoints(request));
	}
	
	@GetMapping(value = "/fetchParticipants/{id}", produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<List<TransactionDto>> fetchParticipants(@PathVariable("id") Long gameId) {
		return new RestResponse<List<TransactionDto>>(ERROR.OK, transactionService.fetchParticipantsByGameId(gameId));
	}
	
	@GetMapping(value = "/fetchParticipantsDetail/{id}", produces = { APPLICATION_JSON_VALUE } )
	@ResponseStatus(HttpStatus.OK)
	public RestResponse<ParticipantsDetailDto> fetchParticipantsDetail(@PathVariable("id") Long gameId) {
		return new RestResponse<ParticipantsDetailDto>(ERROR.OK, transactionService.fetchParticipantsDetailByGameId(gameId));
	}
	
}
