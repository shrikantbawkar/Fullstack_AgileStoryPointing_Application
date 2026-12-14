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
@Table(name = "STORY_DETAIL")
public class Story {
	@Id
	@GeneratedValue(strategy=GenerationType.SEQUENCE, generator="STORY_ID_SEQ")
	@SequenceGenerator(name="STORY_ID_SEQ", sequenceName="STORY_ID_SEQ", allocationSize=1)
	@Column(name = "STORY_ID")
	private Long id;
	
	@ManyToOne
	@JoinColumn(name = "STORY_OWNER_ID", referencedColumnName = "USER_ID", insertable = false, updatable = false)
	@Fetch(FetchMode.JOIN)
	private Users user;
	
	@OneToMany(mappedBy = "story")
	private List<StoryPointTransaction> storyTransactions = new ArrayList<StoryPointTransaction>();
	
	@Column(name = "GAME_ID")
	private Long gameId;
	
	@Column(name = "STORY_NAME")
	private String storyName;
	
	@Column(name = "STORY_OWNER_ID")
	private Long storyOwnerId;
	
	@Column(name = "STORY_DESC")
	private String storyDesc;
	
	@Column(name = "POINT")
	private String point;
		
	@Column(name = "IS_ACTIVE")
	private String isActive;
	
	@Column(name = "IS_FINALIZED")
	private String isFinalized;
	
	protected Story() {
		
	}

	public Story(Long storyOwnerId, Long gameId, String storyName, String storyDesc, String point, String isActive, String isFinalized) {
		this.storyOwnerId= storyOwnerId;
		this.gameId = gameId;
		this.storyName = storyName;
		this.storyDesc = storyDesc;
		this.point = point;
		this.isActive = isActive;
		this.isFinalized = isFinalized;
	}

	public Story(Long id, Long storyOwnerId, Long gameId, String storyName, String storyDesc, String point, String isActive, String isFinalized) {
		this.id = id;
		this.storyOwnerId= storyOwnerId;
		this.gameId = gameId;
		this.storyName = storyName;
		this.storyDesc = storyDesc;
		this.point = point;
		this.isActive = isActive;
		this.isFinalized = isFinalized;
	}

	public Users getUser() {
		return user;
	}

	public void setUser(Users user) {
		this.user = user;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public List<StoryPointTransaction> getStoryTransactions() {
		return storyTransactions;
	}

	public void addStoryTransaction(StoryPointTransaction storyTransaction) {
		this.storyTransactions.add(storyTransaction);
	}
	
	public void removeStoryTransaction(StoryPointTransaction storyTransaction) {
		this.storyTransactions.remove(storyTransaction);
	}
	
	public Long getGameId() {
		return gameId;
	}

	public void setGameId(Long gameId) {
		this.gameId = gameId;
	}

	public String getStoryName() {
		return storyName;
	}

	public void setStoryName(String storyName) {
		this.storyName = storyName;
	}

	public Long getStoryOwnerId() {
		return storyOwnerId;
	}

	public void setStoryOwnerId(Long storyOwnerId) {
		this.storyOwnerId = storyOwnerId;
	}

	public String getStoryDesc() {
		return storyDesc;
	}

	public void setStoryDesc(String storyDesc) {
		this.storyDesc = storyDesc;
	}

	public String getPoint() {
		return point;
	}

	public void setPoint(String point) {
		this.point = point;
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
		return "Story [id=" + id + ", user=" + user + ", gameId=" + gameId + ", storyName=" + storyName
				+ ", storyOwnerId=" + storyOwnerId + ", storyDesc=" + storyDesc + ", point=" + point + ", isActive="
				+ isActive + "]";
	}
	
}
