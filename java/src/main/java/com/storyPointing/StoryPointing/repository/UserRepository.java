package com.storyPointing.StoryPointing.repository;

import javax.persistence.EntityManager;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.Users;

@Repository
@Transactional
public class UserRepository {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Autowired
	EntityManager em;

	public Users save(Users user) {
		if (user.getId() == null) {
			em.persist(user);
		} else {
			em.merge(user);
		}
		
		logger.info("Users data saved successfully!");
		return user;
	}
}
