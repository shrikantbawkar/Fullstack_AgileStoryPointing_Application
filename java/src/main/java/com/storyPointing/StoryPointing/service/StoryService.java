package com.storyPointing.StoryPointing.service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.storyPointing.StoryPointing.dto.story.StoryDto;
import com.storyPointing.StoryPointing.dto.transaction.TransactionDto;
import com.storyPointing.StoryPointing.entity.Story;
import com.storyPointing.StoryPointing.entity.StoryPointTransaction;
import com.storyPointing.StoryPointing.mapper.StoryMapper;
import com.storyPointing.StoryPointing.repository.StoryCrudRepository;
import com.storyPointing.StoryPointing.repository.StoryRepository;

@Service
public class StoryService {
	@Autowired
	private StoryRepository repository;
	
	@Autowired
	private StoryCrudRepository crudRepository;
	
	@Autowired
	private StoryMapper storyMapper;
	
	public String createStory(StoryDto request) {
		repository.save(new Story(request.getStoryOwnerId(), request.getGameId(), request.getStoryName(), request.getStoryDesc(), request.getPoint(), "Y", "N"));

		return "Story created suceessfully!";
		
	}
	
	public String updateStory(StoryDto request) {
		repository.save(new Story(request.getId(), request.getStoryOwnerId(), request.getGameId(), request.getStoryName(), request.getStoryDesc(), request.getPoint(), "Y", request.getIsFinalized()));

		return "Story created suceessfully!";
		
	}
	
	public String createBulkStories(List<StoryDto> stories) {
		List<Story> storyList = new ArrayList<Story>();
		for (StoryDto story : stories) {
			storyList.add(new Story(story.getStoryOwnerId(), story.getGameId(), story.getStoryName(), story.getStoryDesc(), story.getPoint(), "Y", "N"));
        }
	
		crudRepository.saveAll(storyList);
		return "Bulk Stories added Suceessfully!";
		
	}
	
	public List<StoryDto> fetchStories(Long gameId) {
		List<Story> storyList = crudRepository.findByGameId(gameId);
		return storyList.stream().map(this.storyMapper::toDTO).collect(Collectors.toList());
	}

}
