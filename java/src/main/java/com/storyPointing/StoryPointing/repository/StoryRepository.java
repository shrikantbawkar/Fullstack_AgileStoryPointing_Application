package com.storyPointing.StoryPointing.repository;

import javax.persistence.EntityManager;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.Story;

@Repository
@Transactional
public class StoryRepository {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Autowired
	EntityManager em;

	public Story save(Story story) {
		if (story.getId() == null) {
			em.persist(story);
		} else {
			em.merge(story);
		}
		
		logger.info("Game data saved successfully!");
		return story;
	}
}
