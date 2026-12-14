package com.storyPointing.StoryPointing.repository;

import javax.persistence.EntityManager;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.Participants;

@Repository
@Transactional
public class ParticipantRepository {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Autowired
	EntityManager em;

	@Transactional
	public Participants save(Participants participant) {
		if (participant.getId() == null) {
			em.persist(participant);
		} else {
			em.merge(participant);
		}
		em.flush();
		logger.info("Participants data saved successfully!");
		return participant;
	}
}
