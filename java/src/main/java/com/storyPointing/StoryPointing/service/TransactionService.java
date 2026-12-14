package com.storyPointing.StoryPointing.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.storyPointing.StoryPointing.dto.game.GameDto;
import com.storyPointing.StoryPointing.dto.login.ParticipantsDetailDto;
import com.storyPointing.StoryPointing.dto.login.ParticipantsDto;
import com.storyPointing.StoryPointing.dto.transaction.TransactionDto;
import com.storyPointing.StoryPointing.entity.Game;
import com.storyPointing.StoryPointing.entity.Participants;
import com.storyPointing.StoryPointing.entity.StoryPointTransaction;
import com.storyPointing.StoryPointing.mapper.GameMapper;
import com.storyPointing.StoryPointing.mapper.ParticipantMapper;
import com.storyPointing.StoryPointing.mapper.TransactionMapper;
import com.storyPointing.StoryPointing.repository.GameCrudRepository;
import com.storyPointing.StoryPointing.repository.TransactionCrudRepository;
import com.storyPointing.StoryPointing.repository.TransactionRepository;

@Service
public class TransactionService {
	@Autowired
	private TransactionRepository repository;
	
	@Autowired
	private TransactionCrudRepository crudRepository;
	
	@Autowired
	private GameCrudRepository crudGameRepository;
	
	@Autowired
	private TransactionMapper transactionMapper;
	
	@Autowired
	private ParticipantMapper participantMapper;
	
	@Autowired
	private GameMapper gameMapper;
	
	public String addTransaction(TransactionDto request) {
		repository.add(new StoryPointTransaction(request.getGameId(), request.getStoryId(), request.getParticipantId(), request.getPoint()));

		return "Transaction added Suceessfully!";
		
	}
	
	public String resetPoints(List<TransactionDto> transactions) {
		List<StoryPointTransaction> transactionList = new ArrayList<StoryPointTransaction>();
		for (TransactionDto transaction : transactions) {
			transactionList.add(new StoryPointTransaction(transaction.getGameId(), transaction.getStoryId(), transaction.getParticipantId(), transaction.getPoint()));
        }
	
		crudRepository.saveAll(transactionList);
		return "Bulk Transactions added Suceessfully!";
		
	}
	
	public List<TransactionDto> fetchParticipantsByGameId(Long gameId) {
		// List<StoryPointTransaction> transactionList = crudRepository.findDistinctByGameIdIs(gameId);
		List<StoryPointTransaction> transactionList = repository.fetchParticipantsByGameId(gameId);
		return transactionList.stream().map(this.transactionMapper::toDTO).collect(Collectors.toList());

	}
	
	public ParticipantsDetailDto fetchParticipantsDetailByGameId(Long gameId) {
		// List<StoryPointTransaction> transactionList = crudRepository.findDistinctByGameIdIs(gameId);
		List<StoryPointTransaction> transactionList = repository.fetchParticipantsByGameId(gameId);
		List<TransactionDto> pointedTransactions = transactionList.stream().map(this.transactionMapper::toDTO).collect(Collectors.toList());
		List<String> participantIdList = new ArrayList<String>();
		String participantsList;
		for (TransactionDto transaction : pointedTransactions) {
			participantIdList.add(String.valueOf(transaction.getParticipantId()));
        }
		participantsList = String.join(",", participantIdList);
		List<Participants> requestedParticipants = repository.fetchRequestedParticipants(participantsList);
		List<ParticipantsDto> requestedParticipantsDto = requestedParticipants.stream().map(this.participantMapper::toDTO).collect(Collectors.toList());

		Optional<Game> game = crudGameRepository.findById(gameId);
		GameDto gameDto = this.gameMapper.toDTO(game.get());
		return new ParticipantsDetailDto(pointedTransactions, requestedParticipantsDto, gameDto);

	}
	
	public TransactionDto fetchParticipantTransaction(Long gameId, Long storyId, Long participantId) {
		StoryPointTransaction transaction = crudRepository.findFirstByGameIdAndStoryIdAndParticipantIdOrderByIdAsc(gameId, storyId, participantId);
		return this.transactionMapper.toDTO(transaction);
	}

}
