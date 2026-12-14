package com.storyPointing.StoryPointing.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.PointingLkp;

@Repository
@Transactional
public interface PointingLkpCrudRepository extends CrudRepository<PointingLkp, Long> {
	Optional<PointingLkp> findById(Long id);
	List<PointingLkp> findAll();
}
