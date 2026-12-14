package com.storyPointing.StoryPointing.entity;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.OneToMany;
import javax.persistence.SequenceGenerator;
import javax.persistence.Table;

@Entity
@Table(name = "USERS")
public class Users {

	@Id
	@GeneratedValue(strategy=GenerationType.SEQUENCE, generator="USER_ID_SEQ")
	@SequenceGenerator(name="USER_ID_SEQ", sequenceName="USER_ID_SEQ", allocationSize=1)
	@Column(name = "USER_ID")
	private Long id;

	@OneToMany(mappedBy = "user")
	private List<Game> games = new ArrayList<Game>();
	
	@OneToMany(mappedBy = "user")
	private List<Story> stories = new ArrayList<Story>();
	
	@Column(name = "FIRST_NAME")
	private String firstName;

	@Column(name = "LAST_NAME")
	private String lastName;
		
	@Column(name = "EMAIL_ID", nullable = false)
	private String emailId;
	
	@Column(name = "PASSWORD", nullable = false)
	private String password;
	
	@Column(name = "IS_ADMIN")
	private String isAdmin;
	
	@Column(name = "IS_ACTIVE")
	private String isActive;
	
	@Column(name = "IS_SPECTATOR")
	private String isSpectator;
	
	protected Users() {
		
	}
	
	public Users(Long id, String firstName, String lastName, String email, String password, String isAdmin, String isActive, String isSpectator) {
		this.id = id;
		this.firstName = firstName;
		this.lastName = lastName;
		this.emailId = email;
		this.password = password;
		this.isAdmin = isAdmin;
		this.isActive = isActive;
		this.isSpectator = isSpectator;
	}

	public Users(String firstName, String lastName, String email, String password, String isAdmin, String isActive, String isSpectator) {
		this.firstName = firstName;
		this.lastName = lastName;
		this.emailId = email;
		this.password = password;
		this.isAdmin = isAdmin;
		this.isActive = isActive;
		this.isSpectator = isSpectator;
	}
	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public List<Game> getGames() {
		return games;
	}

	public void addGame(Game game) {
		this.games.add(game);
	}
	
	public void removeGame(Game game) {
		this.games.remove(game);
	}

	public List<Story> getStories() {
		return stories;
	}

	public void addGame(Story story) {
		this.stories.add(story);
	}
	
	public void removeGame(Story story) {
		this.stories.remove(story);
	}

	public String getFirstName() {
		return firstName;
	}

	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}

	public String getLastName() {
		return lastName;
	}

	public void setLastName(String lastName) {
		this.lastName = lastName;
	}

	public String getEmailId() {
		return emailId;
	}

	public void setEmailId(String email) {
		this.emailId = email;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getIsAdmin() {
		return isAdmin;
	}

	public void setIsAdmin(String isAdmin) {
		this.isAdmin = isAdmin;
	}

	public String getIsActive() {
		return isActive;
	}

	public void setIsActive(String isActive) {
		this.isActive = isActive;
	}

	public String getIsSpectator() {
		return isSpectator;
	}

	public void setIsSpectator(String isSpectator) {
		this.isSpectator = isSpectator;
	}

	@Override
	public String toString() {
		return "Users [id=" + id + ", firstName=" + firstName + ", lastName=" + lastName + ", emailId=" + emailId
				+ ", password=" + password + ", isAdmin=" + isAdmin + ", isActive=" + isActive + ", isSpectator="
				+ isSpectator + "]";
	}

	
	
}
