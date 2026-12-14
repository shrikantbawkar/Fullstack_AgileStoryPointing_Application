package com.storyPointing.StoryPointing.repository;

import java.util.List;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.Participants;

@Repository
@Transactional
public interface ParticipantCrudRepository extends CrudRepository<Participants, Long> {
	List<Participants> findByEmailId(String email);
}
