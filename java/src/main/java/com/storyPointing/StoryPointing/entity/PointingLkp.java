package com.storyPointing.StoryPointing.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "POINTING_LKP")
public class PointingLkp {
	@Id
	@Column(name = "LKP_ID")
	private Long id;
	
	@Column(name = "LKP_CODE")
	private String lkpCode;
	
	@Column(name = "LKP_VALUE")
	private String lkpValue;
	
	@Column(name = "IS_ACTIVE")
	private String isActive;

	@Column(name = "SEQUENCE")
	private Long sequence;
	
	protected PointingLkp() {
		
	}

	public PointingLkp(Long id, String lkpCode, String lkpValue, String isActive, Long sequence) {
		this.id = id;
		this.lkpCode = lkpCode;
		this.lkpValue = lkpValue;
		this.sequence = sequence;
		this.isActive = isActive;
	}

	public PointingLkp(String lkpCode, String lkpValue, String isActive, Long sequence) {
		this.lkpCode = lkpCode;
		this.lkpValue = lkpValue;
		this.sequence = sequence;
		this.isActive = isActive;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getLkpCode() {
		return lkpCode;
	}

	public void setLkpCode(String lkpCode) {
		this.lkpCode = lkpCode;
	}

	public String getLkpValue() {
		return lkpValue;
	}

	public void setLkpValue(String lkpValue) {
		this.lkpValue = lkpValue;
	}

	public String getIsActive() {
		return isActive;
	}

	public void setIsActive(String isActive) {
		this.isActive = isActive;
	}

	public Long getSequence() {
		return sequence;
	}

	public void setSequence(Long sequence) {
		this.sequence = sequence;
	}

	@Override
	public String toString() {
		return "PointingLkp [id=" + id + ", lkpCode=" + lkpCode + ", lkpValue=" + lkpValue + ", isActive=" + isActive
				+ ", sequence=" + sequence + "]";
	}

}
