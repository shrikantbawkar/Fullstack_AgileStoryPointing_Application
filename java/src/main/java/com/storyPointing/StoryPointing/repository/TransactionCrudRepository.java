package com.storyPointing.StoryPointing.repository;

import java.util.List;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.StoryPointTransaction;

@Repository
@Transactional
public interface TransactionCrudRepository extends CrudRepository<StoryPointTransaction, Long> {
	StoryPointTransaction findFirstByGameIdAndStoryIdAndParticipantIdOrderByIdAsc(Long gameId, Long storyId, Long participantId);
	List<StoryPointTransaction> findDistinctByGameIdIs(Long gameId);

}
