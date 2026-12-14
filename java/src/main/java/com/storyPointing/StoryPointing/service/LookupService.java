package com.storyPointing.StoryPointing.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.storyPointing.StoryPointing.entity.PointingLkp;
import com.storyPointing.StoryPointing.repository.PointingLkpCrudRepository;

@Service
public class LookupService {

	@Autowired
	private PointingLkpCrudRepository crudRepository;
	
	public List<PointingLkp> fetchPointingLkp() {
		return crudRepository.findAll();
	}
}
