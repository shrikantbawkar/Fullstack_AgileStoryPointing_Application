CREATE TABLE USERS
(
    user_id NUMBER,
    first_name VARCHAR2(50),
    last_name VARCHAR2(50),
    email_id VARCHAR2(255) NOT NULL,
    is_admin VARCHAR2(1),
    is_active VARCHAR2(1),
    CONSTRAINT PK_USER_ID PRIMARY KEY (user_id)
);

ALTER TABLE USERS 
ADD (
    PASSWORD VARCHAR2(40),
    IS_SPECTATOR VARCHAR2(1),
    CONSTRAINT UK_EMAIL_ID UNIQUE (EMAIL_ID)
);

ALTER TABLE USERS 
ADD (
    CONSTRAINT PASS_N_NULL CHECK (PASSWORD IS NOT NULL)
);

INSERT INTO users (user_id, first_name, last_name, email_id, is_admin, is_active) VALUES(1, 'Aai Aaba', 'Aai Aaba', 'aaiaaba@gmail.com', 'Y', 'Y');
