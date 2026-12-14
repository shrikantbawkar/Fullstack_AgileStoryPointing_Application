package com.storyPointing.StoryPointing.mapper;

import org.modelmapper.ModelMapper;
import org.modelmapper.PropertyMap;
import org.springframework.stereotype.Component;

import com.storyPointing.StoryPointing.dto.transaction.TransactionDto;
import com.storyPointing.StoryPointing.entity.StoryPointTransaction;
import com.storyPointing.StoryPointing.utils.MapperUtils;

@Component
public class TransactionMapper {

	private final ModelMapper mapper;
	
	public TransactionMapper() {
		this.mapper = this.configMapper();
	}
	
	private ModelMapper configMapper() {
		ModelMapper modelMapper = MapperUtils.CreateWithMatching();
		PropertyMap<StoryPointTransaction, TransactionDto> map = new PropertyMap<StoryPointTransaction, TransactionDto>() {
			@Override
			protected void configure() {
				// Custom mapping goes here
			}
		};
		modelMapper.addMappings(map);
		
		return modelMapper;
	}
	
	public TransactionDto toDTO(StoryPointTransaction entity) {
		return this.mapper.map(entity, TransactionDto.class);
	}
}
