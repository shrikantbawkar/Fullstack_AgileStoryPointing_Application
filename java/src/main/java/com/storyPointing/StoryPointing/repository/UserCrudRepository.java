package com.storyPointing.StoryPointing.repository;

import java.util.List;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.entity.Users;

@Repository
@Transactional
public interface UserCrudRepository extends CrudRepository<Users, Long> {
	List<Users> findByEmailId(String email);
}
