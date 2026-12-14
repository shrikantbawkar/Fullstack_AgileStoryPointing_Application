package com.storyPointing.StoryPointing.mapper;

import org.modelmapper.ModelMapper;
import org.modelmapper.PropertyMap;
import org.springframework.stereotype.Component;

import com.storyPointing.StoryPointing.dto.login.ParticipantsDto;
import com.storyPointing.StoryPointing.entity.Participants;
import com.storyPointing.StoryPointing.utils.MapperUtils;

@Component
public class ParticipantMapper {

	private final ModelMapper mapper;
	
	public ParticipantMapper() {
		this.mapper = this.configMapper();
	}
	
	private ModelMapper configMapper() {
		ModelMapper modelMapper = MapperUtils.CreateWithMatching();
		PropertyMap<Participants, ParticipantsDto> map = new PropertyMap<Participants, ParticipantsDto>() {
			@Override
			protected void configure() {
				// configure props
			}
		};
		modelMapper.addMappings(map);
		
		return modelMapper;
	}
	
	public ParticipantsDto toDTO(Participants entity) {
		return this.mapper.map(entity, ParticipantsDto.class);
	}
}
