package com.storyPointing.StoryPointing.dto.login;

import java.util.List;

import com.storyPointing.StoryPointing.dto.game.GameDto;
import com.storyPointing.StoryPointing.dto.transaction.TransactionDto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor(force = true)
public class ParticipantsDetailDto {
	private List<TransactionDto> pointedTransactions;
	private List<ParticipantsDto> participants;
	private GameDto game;

	public ParticipantsDetailDto(List<TransactionDto> pointedTransactions, List<ParticipantsDto> participants, GameDto game) {
		this.pointedTransactions = pointedTransactions;
		this.participants = participants;
		this.game = game;
	}
	
}

