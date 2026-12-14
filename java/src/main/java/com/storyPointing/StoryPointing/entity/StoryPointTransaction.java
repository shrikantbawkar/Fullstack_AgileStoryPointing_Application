package com.storyPointing.StoryPointing.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.OneToOne;
import javax.persistence.SequenceGenerator;
import javax.persistence.Table;

import org.hibernate.annotations.Fetch;
import org.hibernate.annotations.FetchMode;

@Entity
@Table(name = "STORY_POINT_TRAN")
public class StoryPointTransaction {
	@Id
	@GeneratedValue(strategy=GenerationType.SEQUENCE, generator="TRANSACTION_ID_SEQ")
	@SequenceGenerator(name="TRANSACTION_ID_SEQ", sequenceName="TRANSACTION_ID_SEQ", allocationSize=1)
	@Column(name = "TRAN_ID")
	private Long id;
	
	@ManyToOne
	@JoinColumn(name = "GAME_ID", referencedColumnName = "GAME_ID", insertable = false, updatable = false)
	@Fetch(FetchMode.JOIN)
	private Game game;
	
	@ManyToOne
	@JoinColumn(name = "STORY_ID", referencedColumnName = "STORY_ID", insertable = false, updatable = false)
	@Fetch(FetchMode.JOIN)
	private Story story;
	
	@ManyToOne
	@JoinColumn(name = "PARTICIPANT_ID", referencedColumnName = "PARTICIPANT_ID", insertable = false, updatable = false)
	@Fetch(FetchMode.JOIN)
	private Participants participant;
	
	@Column(name = "GAME_ID")
	private Long gameId;
	
	@Column(name = "STORY_ID")
	private Long storyId;
	
	@Column(name = "PARTICIPANT_ID")
	private Long participantId;
	
	@Column(name = "POINT")
	private String point;
	
	protected StoryPointTransaction() {
		
	}

	public StoryPointTransaction(Long gameId, Long storyId, Long participantId, String point) {
		this.gameId= gameId;
		this.storyId = storyId;
		this.participantId = participantId;
		this.point = point;
	}

	public Participants getParticipant() {
		return participant;
	}

	public void setParticipant(Participants participant) {
		this.participant = participant;
	}
	
	public Game getGame() {
		return game;
	}

	public void setGame(Game game) {
		this.game = game;
	}
	
	public Story getStory() {
		return story;
	}

	public void setGame(Story story) {
		this.story = story;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Long getGameId() {
		return gameId;
	}

	public void setGameId(Long gameId) {
		this.gameId = gameId;
	}

	public Long getStoryId() {
		return storyId;
	}

	public void setStoryId(Long storyId) {
		this.storyId = storyId;
	}

	public Long getParticipantId() {
		return participantId;
	}

	public void setParticipantId(Long participantId) {
		this.participantId = participantId;
	}

	public String getPoint() {
		return point;
	}

	public void setPoint(String point) {
		this.point = point;
	}

	@Override
	public String toString() {
		return "StoryPointTransaction [id=" + id + ", gameId=" + gameId + ", storyId=" + storyId + ", participantId="
				+ participantId + ", point=" + point + "]";
	}

	
}
