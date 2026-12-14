package com.storyPointing.StoryPointing.mapper;

import org.modelmapper.ModelMapper;
import org.modelmapper.PropertyMap;
import org.springframework.stereotype.Component;

import com.storyPointing.StoryPointing.dto.game.GameDto;
import com.storyPointing.StoryPointing.entity.Game;
import com.storyPointing.StoryPointing.utils.MapperUtils;

@Component
public class GameMapper {

	private final ModelMapper mapper;
	
	public GameMapper() {
		this.mapper = this.configMapper();
	}
	
	private ModelMapper configMapper() {
		ModelMapper modelMapper = MapperUtils.CreateWithMatching();
		PropertyMap<Game, GameDto> map = new PropertyMap<Game, GameDto>() {
			@Override
			protected void configure() {
				// Custom mapping goes here
			}
		};
		modelMapper.addMappings(map);
		
		return modelMapper;
	}
	
	public GameDto toDTO(Game entity) {
		return this.mapper.map(entity, GameDto.class);
	}
}
