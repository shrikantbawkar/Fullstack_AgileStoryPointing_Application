package com.storyPointing.StoryPointing.utils;

import org.modelmapper.ModelMapper;
import org.modelmapper.convention.MatchingStrategies;

public class MapperUtils {

	private MapperUtils() {
		throw new IllegalAccessError("Can not access MapperUtils class");
	}
	
	public static ModelMapper CreateWithMatching() {
		ModelMapper modelMapper = new ModelMapper();
		modelMapper.getConfiguration().setMatchingStrategy(MatchingStrategies.STRICT);
		return modelMapper;
	}
}
