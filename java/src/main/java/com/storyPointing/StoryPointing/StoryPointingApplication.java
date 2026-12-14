package com.storyPointing.StoryPointing;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;

import com.storyPointing.StoryPointing.repository.UserRepository;

@SpringBootApplication
public class StoryPointingApplication extends SpringBootServletInitializer {
	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Autowired
	private UserRepository repository;

	public static void main(String[] args) {
		SpringApplication.run(StoryPointingApplication.class, args);
	}

	@Override
	protected SpringApplicationBuilder configure(SpringApplicationBuilder application) {
		return application.sources(StoryPointingApplication.class);
	}

	/*@Override
	public void run(String... args) throws Exception {
		
		// repository.save(new Users(1l, "AaiaabaFirst", "AaiaabaLast", "aaiaabaJPA@aaiaabaApp.com", "aaiaabaApp", "Y", "Y", "N"));
		// repository.save(new Users("testFirst1", "testLast1", "test1@test1.com", "shreklearnTest1", "Y", "Y", "N"));

		logger.info("Application running successfully!");

	}*/
		
}
