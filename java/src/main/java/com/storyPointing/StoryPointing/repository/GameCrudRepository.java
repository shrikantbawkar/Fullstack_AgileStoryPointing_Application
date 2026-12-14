package com.storyPointing.StoryPointing.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.Game;

@Repository
@Transactional
public interface GameCrudRepository extends CrudRepository<Game, Long> {
	Optional<Game> findById(Long id);
	List<Game> findByGameOwnerId(Long id);
	List<Game> findAll();
}
