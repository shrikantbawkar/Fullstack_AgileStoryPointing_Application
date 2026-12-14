package com.storyPointing.StoryPointing.utils;

public class Enums {

	public enum ERROR {
		OK(0, MSG.SUCCESS.msgTxt),
		NOT_OK(500, MSG.FAILED.msgTxt);
		public final int code;
		public final String msg;

		ERROR(int code, String msg) {
			this.code = code;
			this.msg = msg;
		}
	}
	
	public enum MSG {
		SUCCESS("Resuest proccessed successfully"),
		FAILED("Unable to process the request");
		public final String msgTxt;

		MSG(String msgTxt) {
			this.msgTxt = msgTxt;
		}
	}
}
