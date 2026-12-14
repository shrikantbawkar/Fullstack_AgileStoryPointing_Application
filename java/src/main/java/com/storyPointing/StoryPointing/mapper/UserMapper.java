package com.storyPointing.StoryPointing.mapper;

import org.modelmapper.ModelMapper;
import org.modelmapper.PropertyMap;
import org.springframework.stereotype.Component;

import com.storyPointing.StoryPointing.dto.login.UsersDto;
import com.storyPointing.StoryPointing.entity.Users;
import com.storyPointing.StoryPointing.utils.MapperUtils;

@Component
public class UserMapper {

	private final ModelMapper mapper;
	
	public UserMapper() {
		this.mapper = this.configMapper();
	}
	
	private ModelMapper configMapper() {
		ModelMapper modelMapper = MapperUtils.CreateWithMatching();
		PropertyMap<Users, UsersDto> map = new PropertyMap<Users, UsersDto>() {
			@Override
			protected void configure() {
				// map().setUserName(this.source.getEmailId());
			}
		};
		modelMapper.addMappings(map);
		
		return modelMapper;
	}
	
	public UsersDto toDTO(Users entity) {
		return this.mapper.map(entity, UsersDto.class);
	}
}
