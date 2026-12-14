CREATE TABLE POINTING_LKP
(
    lkp_id NUMBER,
    lkp_code VARCHAR2(50),
    lkp_value VARCHAR2(100),
    is_active VARCHAR2(1),
    sequence NUMBER NOT NULL,
    CONSTRAINT PK_lkp_id PRIMARY KEY (lkp_id)
);

ALTER TABLE POINTING_LKP 
ADD (
    sequence NUMBER
);
