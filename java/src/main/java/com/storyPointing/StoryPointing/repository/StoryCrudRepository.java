package com.storyPointing.StoryPointing.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.Story;

@Repository
@Transactional
public interface StoryCrudRepository extends CrudRepository<Story, Long> {
	Optional<Story> findById(Long id);
	List<Story> findByGameId(Long id);
	List<Story> findAll();
}
