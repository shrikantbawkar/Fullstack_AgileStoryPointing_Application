package com.storyPointing.StoryPointing.mapper;

import org.modelmapper.ModelMapper;
import org.modelmapper.PropertyMap;
import org.springframework.stereotype.Component;

import com.storyPointing.StoryPointing.dto.story.StoryDto;
import com.storyPointing.StoryPointing.entity.Story;
import com.storyPointing.StoryPointing.utils.MapperUtils;

@Component
public class StoryMapper {

	private final ModelMapper mapper;
	
	public StoryMapper() {
		this.mapper = this.configMapper();
	}
	
	private ModelMapper configMapper() {
		ModelMapper modelMapper = MapperUtils.CreateWithMatching();
		PropertyMap<Story, StoryDto> map = new PropertyMap<Story, StoryDto>() {
			@Override
			protected void configure() {
				// Custom mapping goes here
			}
		};
		modelMapper.addMappings(map);
		
		return modelMapper;
	}
	
	public StoryDto toDTO(Story entity) {
		return this.mapper.map(entity, StoryDto.class);
	}
}
