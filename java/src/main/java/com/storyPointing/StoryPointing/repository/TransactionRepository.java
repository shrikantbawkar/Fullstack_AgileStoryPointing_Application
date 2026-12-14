package com.storyPointing.StoryPointing.repository;

import java.util.List;

import javax.persistence.EntityManager;
import javax.persistence.Query;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.Participants;
import com.storyPointing.StoryPointing.entity.StoryPointTransaction;

@Repository
@Transactional
public class TransactionRepository {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Autowired
	EntityManager em;

	public StoryPointTransaction add(StoryPointTransaction transaction) {
		em.persist(transaction);
		em.flush();
		logger.info("Transaction data saved successfully!");
		return transaction;
	}
	
	@SuppressWarnings("unchecked")
	public List<StoryPointTransaction> fetchParticipantsByGameId(Long gameId) {
		Query query = em.createNativeQuery("select * from (select TRAN_ID, GAME_ID, STORY_ID, PARTICIPANT_ID, POINT, row_number() over ( partition by PARTICIPANT_ID order by TRAN_ID desc nulls last ) r from SHREKLEARN.STORY_POINT_TRAN where GAME_ID = "+gameId+") where r = 1", StoryPointTransaction.class);
		return query.getResultList();
	}
	
	@SuppressWarnings("unchecked")
	public List<Participants> fetchRequestedParticipants(String participantsList) {
		Query query = em.createNativeQuery("SELECT * FROM SHREKLEARN.PARTICIPANTS WHERE PARTICIPANT_ID IN ("+participantsList+")", Participants.class);
		return query.getResultList();
	}
}
