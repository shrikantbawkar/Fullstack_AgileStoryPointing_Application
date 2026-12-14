package com.storyPointing.StoryPointing.entity;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import javax.persistence.OneToOne;
import javax.persistence.SequenceGenerator;
import javax.persistence.Table;

import org.hibernate.annotations.Fetch;
import org.hibernate.annotations.FetchMode;

@Entity
@Table(name = "GAME")
public class Game {
	@Id
	@GeneratedValue(strategy=GenerationType.SEQUENCE, generator="ID_SEQ")
	@SequenceGenerator(name="ID_SEQ", sequenceName="ID_SEQ", allocationSize=1)
	@Column(name = "GAME_ID")
	private Long id;
	
	@ManyToOne
	@JoinColumn(name = "GAME_OWNER_ID", referencedColumnName = "USER_ID", insertable = false, updatable = false)
	@Fetch(FetchMode.JOIN)
	private Users user;
	
	@OneToMany(mappedBy = "game")
	private List<StoryPointTransaction> gameTransactions = new ArrayList<StoryPointTransaction>();
	
	@Column(name = "GAME_NAME")
	private String gameName;
	
	@Column(name = "GAME_OWNER_ID")
	private Long gameOwnerId;
	
	@Column(name = "GAME_DESC")
	private String gameDesc;
	
	@Column(name = "VELOCITY")
	private Long velocity;
	
	@Column(name = "POINT_TYPE_CODE")
	private String pointingTypeCode;
	
	@Column(name = "IS_ACTIVE")
	private String isActive;
	
	@Column(name = "IS_FINALIZED")
	private String isFinalized;
	
	@Column(name = "SELECTED_STORY_TO_POINT")
	private Long selectedStoryToPoint;
	
	@Column(name = "IS_CARD_FLIPPED")
	private String isCardFlipped;
	
	protected Game() {
		
	}

	public Game(Long gameOwnerId, String gameName, String gameDesc, Long velocity, String pointingTypeCode, Long selectedStoryToPoint, String isCardFlipped, String isActive, String isFinalized) {
		this.gameOwnerId= gameOwnerId; 
		this.gameName = gameName;
		this.gameDesc = gameDesc;
		this.velocity = velocity;
		this.pointingTypeCode = pointingTypeCode;
		this.selectedStoryToPoint= selectedStoryToPoint;
		this.isCardFlipped = isCardFlipped;
		this.isActive = isActive;
		this.isFinalized = isFinalized;
	}

	public Game(Long id, Long gameOwnerId, String gameName, String gameDesc, Long velocity, String pointingTypeCode,
			Long selectedStoryToPoint, String isCardFlipped, String isActive, String isFinalized) {
		this.id = id;
		this.gameOwnerId= gameOwnerId; 
		this.gameName = gameName;
		this.gameDesc = gameDesc;
		this.velocity = velocity;
		this.pointingTypeCode = pointingTypeCode;
		this.selectedStoryToPoint= selectedStoryToPoint;
		this.isCardFlipped = isCardFlipped;
		this.isActive = isActive;
		this.isFinalized = isFinalized;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}
	
	public List<StoryPointTransaction> getGameTransactions() {
		return gameTransactions;
	}

	public void addGameTransaction(StoryPointTransaction gameTransaction) {
		this.gameTransactions.add(gameTransaction);
	}
	
	public void removeGameTransaction(StoryPointTransaction gameTransaction) {
		this.gameTransactions.remove(gameTransaction);
	}
	
	public Long getGameOwnerId() {
		return gameOwnerId;
	}

	public void setGameOwnerId(Long gameOwnerId) {
		this.gameOwnerId = gameOwnerId;
	}
	
	public Long getSelectedStoryToPoint() {
		return selectedStoryToPoint;
	}

	public void setSelectedStoryToPoint(Long selectedStoryToPoint) {
		this.selectedStoryToPoint = selectedStoryToPoint;
	}

	public String getIsCardFlipped() {
		return isCardFlipped;
	}

	public void setIsCardFlipped(String isCardFlipped) {
		this.isCardFlipped = isCardFlipped;
	}

	public Users getUser() {
		return user;
	}

	public void setUser(Users user) {
		this.user = user;
	}
	
	public String getGameName() {
		return gameName;
	}

	public void setGameName(String gameName) {
		this.gameName = gameName;
	}

	public String getGameDesc() {
		return gameDesc;
	}

	public void setGameDesc(String gameDesc) {
		this.gameDesc = gameDesc;
	}

	public Long getVelocity() {
		return velocity;
	}

	public void setVelocity(Long velocity) {
		this.velocity = velocity;
	}

	public String getPointingTypeCode() {
		return pointingTypeCode;
	}

	public void setPointingTypeCode(String pointingTypeCode) {
		this.pointingTypeCode = pointingTypeCode;
	}

	public String getIsActive() {
		return isActive;
	}

	public void setIsActive(String isActive) {
		this.isActive = isActive;
	}

	public String getIsFinalized() {
		return isFinalized;
	}

	public void setIsFinalized(String isFinalized) {
		this.isFinalized = isFinalized;
	}

	@Override
	public String toString() {
		return "Game [id=" + id + ", gameName=" + gameName + ", gameDesc=" + gameDesc + ", velocity=" + velocity
				+ ", pointingTypeCode=" + pointingTypeCode + ", isActive=" + isActive + "]";
	}
	
}
