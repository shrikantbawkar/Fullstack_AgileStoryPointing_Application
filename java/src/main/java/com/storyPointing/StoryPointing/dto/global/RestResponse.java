package com.storyPointing.StoryPointing.dto.global;

import com.storyPointing.StoryPointing.utils.Enums.ERROR;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor(force = true)
public class RestResponse<T> {
	private long msgCode;
	private String msgDesc = "OK";
	private T data;
	
	public RestResponse(ERROR error) {
		this(error.code, error.msg);
	}

	public RestResponse(long code, String msg) {
		this.msgCode = code;
		this.msgDesc = msg;
	}
	
	public RestResponse(ERROR error, T data) {
		this(error.code, error.msg, data);
	}

}
