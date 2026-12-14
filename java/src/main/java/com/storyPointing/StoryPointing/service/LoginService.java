package com.storyPointing.StoryPointing.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.storyPointing.StoryPointing.dto.login.ParticipantsDto;
import com.storyPointing.StoryPointing.dto.login.RegisterRequest;
import com.storyPointing.StoryPointing.dto.login.UsersDto;
import com.storyPointing.StoryPointing.entity.Participants;
import com.storyPointing.StoryPointing.entity.Users;
import com.storyPointing.StoryPointing.mapper.ParticipantMapper;
import com.storyPointing.StoryPointing.mapper.UserMapper;
import com.storyPointing.StoryPointing.repository.ParticipantCrudRepository;
import com.storyPointing.StoryPointing.repository.ParticipantRepository;
import com.storyPointing.StoryPointing.repository.UserCrudRepository;
import com.storyPointing.StoryPointing.repository.UserRepository;

@Service
public class LoginService {
	@Autowired
	private UserRepository repository;
	
	@Autowired
	private ParticipantRepository participantRepository;

	@Autowired
	private ParticipantCrudRepository participantCrudRepository;
	
	@Autowired
	private UserCrudRepository crudRepository;
	@Autowired
	private UserMapper userMapper;
	
	@Autowired
	private ParticipantMapper participantMapper;
	
	public String registerUser(RegisterRequest request) {
		repository.save(new Users(request.getFirstName(), request.getLastName(), request.getEmailId().toLowerCase(), request.getPassword(), request.getIsAdmin(), "N", request.getIsSpectator()));

		return "suceess";
		
	}
	
	@Transactional
	public String activateUser(RegisterRequest request) {
		List<Users> userDetailList = crudRepository.findByEmailId(request.getEmailId().toLowerCase());
		Users userDetail;
		if (!userDetailList.isEmpty()) {
			userDetail = userDetailList.get(0);
			repository.save(new Users(userDetail.getId(), userDetail.getFirstName(), userDetail.getLastName(), userDetail.getEmailId().toLowerCase(), userDetail.getPassword(), userDetail.getIsAdmin(), "Y", userDetail.getIsSpectator()));
		} else {
			throw new RuntimeException("User not found");
		}
		
		return "User Activated successfully !";
	}
	
	public UsersDto loginUser(RegisterRequest request) {
		List<Users> userDetailList = crudRepository.findByEmailId(request.getUserName().toLowerCase());
		Users userDetail; 
		if (!userDetailList.isEmpty()) {
			userDetail = userDetailList.get(0);
			if (userDetail.getPassword().equals(request.getPassword())) {
				return userMapper.toDTO(userDetail);
			} else {
				throw new RuntimeException("Invalid password");
			}
		} else {
			throw new RuntimeException("User not found");
		}
	}
	
	@Transactional
	public ParticipantsDto loginParticipant(ParticipantsDto request) {
		List<Participants> participantsList = participantCrudRepository.findByEmailId(request.getEmailId().toLowerCase());
		Participants participant; 
		if (!participantsList.isEmpty()) {
			participant = participantsList.get(0);
			ParticipantsDto participantsDto = participantMapper.toDTO(participant);
			participantRepository.save(new Participants(participantsDto.getId(), request.getDisplayName(), participantsDto.getEmailId().toLowerCase(), "Y", request.getIsSpectator()));
			participantsDto.setDisplayName(request.getDisplayName());
			return participantsDto;

		} else {
			participantRepository.save(new Participants(null, request.getDisplayName(), request.getEmailId().toLowerCase(), "Y", request.getIsSpectator()));
			List<Participants> newParticipantsList = participantCrudRepository.findByEmailId(request.getEmailId().toLowerCase());

			Participants newParticipant = newParticipantsList.get(0);
			ParticipantsDto newParticipantsDto = participantMapper.toDTO(newParticipant);
			return newParticipantsDto;
		}
	}
	
	@Transactional
	public ParticipantsDto inActivateParticipant(ParticipantsDto request) {
		participantRepository.save(new Participants(request.getId(), request.getDisplayName(), request.getEmailId().toLowerCase(), "N", request.getIsSpectator()));
		ParticipantsDto response = request;
		response.setIsActive("N");
		return response;
	}
}
