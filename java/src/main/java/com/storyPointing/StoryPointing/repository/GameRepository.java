package com.storyPointing.StoryPointing.repository;

import javax.persistence.EntityManager;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.Game;

@Repository
@Transactional
public class GameRepository {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Autowired
	EntityManager em;

	public Game save(Game game) {
		if (game.getId() == null) {
			em.persist(game);
		} else {
			em.merge(game);
		}
		
		logger.info("Game data saved successfully!");
		return game;
	}
}
