package com.storyPointing.StoryPointing.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.storyPointing.StoryPointing.dto.game.GameDto;
import com.storyPointing.StoryPointing.entity.Game;
import com.storyPointing.StoryPointing.mapper.GameMapper;
import com.storyPointing.StoryPointing.repository.GameCrudRepository;
import com.storyPointing.StoryPointing.repository.GameRepository;

@Service
public class GameService {
	@Autowired
	private GameRepository repository;
	
	@Autowired
	private GameCrudRepository crudRepository;
	
	@Autowired
	private GameMapper gameMapper;
	
	public String createGame(GameDto request) {
		repository.save(new Game(request.getGameOwnerId(), request.getGameName(), request.getGameDesc(), request.getVelocity(), request.getPointingTypeCode(), null, "N", "Y", "N"));

		return "Game created suceessfully!";
		
	}
	
	public String updateGame(GameDto request) {
		repository.save(new Game(request.getId(), request.getGameOwnerId(), request.getGameName(), request.getGameDesc(), request.getVelocity(), request.getPointingTypeCode(), request.getSelectedStoryToPoint(), request.getIsCardFlipped(), "Y", request.getIsFinalized()));

		return "Game updated suceessfully!";
		
	}
	
	public List<GameDto> fetchGames(Long userId) {
		List<Game> gameList = crudRepository.findByGameOwnerId(userId);
		return gameList.stream().map(this.gameMapper::toDTO).collect(Collectors.toList());
	}
	
	public GameDto fetchGame(Long gameId) {
		Optional<Game> game = crudRepository.findById(gameId);
		return this.gameMapper.toDTO(game.get());
	}

}
