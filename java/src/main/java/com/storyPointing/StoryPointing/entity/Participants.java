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
@Table(name = "PARTICIPANTS")
public class Participants {

	@Id
	@GeneratedValue(strategy=GenerationType.SEQUENCE, generator="USER_ID_SEQ")
	@SequenceGenerator(name="USER_ID_SEQ", sequenceName="USER_ID_SEQ", allocationSize=1)
	@Column(name = "PARTICIPANT_ID")
	private Long id;
	
	@OneToMany(mappedBy = "participant")
	private List<StoryPointTransaction> participantTransactions = new ArrayList<StoryPointTransaction>();
	
	@Column(name = "DISPLAY_NAME")
	private String displayName;

	@Column(name = "EMAIL_ID", nullable = false)
	private String emailId;

	@Column(name = "IS_ACTIVE")
	private String isActive;
	
	@Column(name = "IS_SPECTATOR")
	private String isSpectator;
	
	protected Participants() {
		
	}
	
	public Participants(Long id, String displayName, String email, String isActive, String isSpectator) {
		this.id = id;
		this.displayName = displayName;
		this.emailId = email;
		this.isActive = isActive;
		this.isSpectator = isSpectator;
	}

	public Participants(String displayName, String email, String isActive, String isSpectator) {
		this.displayName = displayName;
		this.emailId = email;
		this.isActive = isActive;
		this.isSpectator = isSpectator;
	}

	public List<StoryPointTransaction> getParticipantTransactions() {
		return participantTransactions;
	}

	public void addParticipantTransaction(StoryPointTransaction participantTransaction) {
		this.participantTransactions.add(participantTransaction);
	}
	
	public void removeParticipantTransaction(StoryPointTransaction participantTransaction) {
		this.participantTransactions.remove(participantTransaction);
	}
	
	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getDisplayName() {
		return displayName;
	}

	public void setDisplayName(String displayName) {
		this.displayName = displayName;
	}

	public String getEmailId() {
		return emailId;
	}

	public void setEmailId(String emailId) {
		this.emailId = emailId;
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
		return "Participants [id=" + id + ", displayName=" + displayName + ", emailId=" + emailId + ", isActive="
				+ isActive + ", isSpectator=" + isSpectator + "]";
	}

}
