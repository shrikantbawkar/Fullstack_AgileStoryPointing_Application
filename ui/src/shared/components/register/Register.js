import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { securitySelector } from "../../../state-management/module/rootSelectors";
import { doRegister, resetRegister } from "../../../state-management/module/security/securityAction";
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Checkbox } from 'primereact/checkbox';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { historyPropTypes } from 'history-prop-types';
import { Link, Router } from 'react-router-dom';
import { isEmpty, isValidEmail } from '../../utils/validationUtil';

const initialState = {
    formValues: {
        firstName: '',
        lastName: '',
        emailId: '',
        isAdmin: 'N',
        password: '',
        isSpectator: 'N'
    }
};

const requiredField = {
    firstName: true,
    lastName: true,
    emailId: true,
    isAdmin: false,
    password: true,
    isSpectator: false
}

class Register extends Component {
    static propTypes = {
        isLoading: PropTypes.bool.isRequired,
        isRegistrationFailed: PropTypes.bool.isRequired,
        doRegister: PropTypes.func.isRequired,
        resetRegister: PropTypes.func.isRequired,
        registerSuccessMsg: PropTypes.string.isRequired,
        history: PropTypes.shape(historyPropTypes).isRequired
    };

    constructor(props) {
        super(props);
        this.state = {
            formValid: false,
            ...initialState
        };
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.goLogin = this.goLogin.bind(this);
        this.validate = this.validate.bind(this);
    }

    componentDidMount() {
        // console.log('@@@@@@@@@@@ componentDidMount')
        // const { resetRegister } = this.props;
        // resetRegister();
    }

    handleInputChange(e) {
        let valueRef;
        if (e.target.type === 'checkbox') {
            valueRef = e.target.checked ? 'Y' : 'N';
        } else {
            valueRef = (e.target.id === 'emailId') ? String(e.target.value).toLowerCase() : e.target.value;
        }
        this.setState(prevState => ({
            formValues: {
                ...prevState.formValues,
                [String(e.target.id)]: valueRef
            }
        }), this.validate);
    }

    validate() {
        const fieldArr = Object.keys(initialState.formValues);
        for (let i = 0 ; i < fieldArr.length ; i++) {
            if (requiredField[fieldArr[i]] && isEmpty(this.state.formValues[fieldArr[i]])) {
                this.setState({ formValid: false });
                return;
            }
            if (fieldArr[i] === 'emailId' && !isValidEmail(this.state.formValues[fieldArr[i]])) {
                this.setState({ formValid: false });
                return;
            }
        }
        this.setState({ formValid: true });
    }

    handleSubmit(e) {
        const { doRegister } = this.props;
        const { formValues } = this.state;
        doRegister(formValues);
    }

    goLogin() {
        const { history } = this.props;
        history.push('/login');
    }
    render() {
        const { formValues, formValid } = this.state;
        const { registerSuccessMsg, history } = this.props;
        return (
            <>
                <h1>Registration</h1>
                {registerSuccessMsg === 'failed' ? 
                    <>
                        <Message severity='error' text='Registration failed! Try again with different values with unique email Id'></Message><br /><br />
                    </> : <></>
                }
                {registerSuccessMsg === 'success' ?
                    <>
                        <div>You have registered successfully! Click <Router history={history}>
                            <Link to='/login'>Login</Link>
                        </Router> to access the application. </div><br />
                    </> : 
                    <>
                        <div className="p-field">
                            <label htmlFor="firstName" className="">First Name&nbsp;*&nbsp;</label>
                            <InputText id="firstName" key="firstName" aria-describedby="firstName-help" className=""
                                value={formValues.firstName}
                                onChange={this.handleInputChange}
                            />
                        </div><br/>
                        <div className="p-field">
                            <label htmlFor="lastName" className="">Last Name&nbsp;*&nbsp;</label>
                            <InputText id="lastName" key="lastName" aria-describedby="lastName-help" className=""
                                value={formValues.lastName}
                                onChange={this.handleInputChange}
                            />
                        </div><br/>
                        <div className="p-field">
                            <label htmlFor="emailId" className="">Username / Email Id&nbsp;*&nbsp;</label>
                            <InputText id="emailId" key="emailId" aria-describedby="emailId-help" className=""
                                value={formValues.emailId}
                                onChange={this.handleInputChange}
                            />
                        </div><br/>
                        <div className="p-field">
                            <label htmlFor="password" className="">Password&nbsp;*&nbsp;</label>
                            <Password id="password" key="password" aria-describedby="password-help" className=""
                                value={formValues.password}
                                onChange={this.handleInputChange}
                            />
                        </div><br/>
                        <div className="">
                            <label htmlFor="isSpectator">Is Spectator&nbsp;&nbsp;</label>
                            <Checkbox id="isSpectator" key="isSpectator"
                                checked={formValues.isSpectator === 'Y' ? true : false}
                                onChange={this.handleInputChange} 
                            />
                        </div><br/>

                        <Button disabled={!formValid} label="Submit" key="Submit" onClick={this.handleSubmit} />
                        <Button label="login" key="login" className="p-button-link" onClick={this.goLogin} />
                    </>
                }
            </>
        );
    }
}

const mapStateToProps = state => ({
    isLoading: securitySelector.getIsLoading(state),
    isRegistrationFailed: securitySelector.getIsRegistrationFailed(state),
    registerSuccessMsg: securitySelector.getRegisterSuccessMsg(state)
});

const mapDispatchToProps = {
    doRegister,
    resetRegister
};

export const RegisterContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(Register);
