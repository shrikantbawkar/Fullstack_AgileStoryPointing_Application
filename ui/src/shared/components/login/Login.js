import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { securitySelector } from "../../../state-management/module/rootSelectors";
import { dispatchAuthenticate } from "../../../state-management/module/security/securityAction";
import { HashRouter as Router, Link } from 'react-router-dom';
import { historyPropTypes } from 'history-prop-types';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Message } from 'primereact/message';
import { isEmpty, isValidEmail } from '../../utils/validationUtil';

const initialState = {
    formValues: {
        userName: '',
        password: ''
    }
};
const requiredField = {
    userName: true,
    password: true
}
class Login extends Component {
    static propTypes = {
        isLoading: PropTypes.bool.isRequired,
        dispatchAuthenticate: PropTypes.func.isRequired,
        history: PropTypes.shape(historyPropTypes).isRequired,
        authFailed: PropTypes.shape(Object)
    };

    static defaultProps = {
        authFailed: null
    }
    constructor(props) {
        super(props);
        this.state = {
            formValid: false,
            ...initialState
        };
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.validate = this.validate.bind(this);
    }

    handleInputChange(e) {
        const val = (e.target.id === 'userName') ? String(e.target.value).toLowerCase() : e.target.value;
        this.setState(prevState => ({
            formValues: {
                ...prevState.formValues,
                [String(e.target.id)]: val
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
            if (fieldArr[i] === 'userName' && !isValidEmail(this.state.formValues[fieldArr[i]])) {
                this.setState({ formValid: false });
                return;
            }
        }
        this.setState({ formValid: true });
    }

    handleSubmit(e) {
        const { dispatchAuthenticate, history } = this.props;
        const { formValues } = this.state;
        dispatchAuthenticate(formValues, history);
    }

    render() {
        const { formValues, formValid } = this.state;
        const { authFailed } = this.props;
        return (
            <>
                <h1>Login</h1>
                <br /><br />

                {authFailed !== null ? 
                    <>
                        <Message severity='error' text='Auth Failed!'></Message><br /><br />
                    </> : <></>
                }
                <div className="p-field">
                    <label htmlFor="userName" className="">Username / Email Id&nbsp;*&nbsp;</label>
                    <InputText id="userName" key="userName" aria-describedby="userName-help" className=""
                        value={formValues.userName}
                        onChange={this.handleInputChange}
                    />
                </div><br/>
                <div className="p-field">
                    <label htmlFor="password" className="">Password&nbsp;*&nbsp;</label>
                    <Password id="password" key="password" aria-describedby="password-help" feedback={false} className=""
                        value={formValues.password}
                        onChange={this.handleInputChange}
                    />
                </div><br/>
                
                <Button disabled={!formValid} label="Submit" key="Submit" onClick={this.handleSubmit} /><br /><br />
                <span>New user? Click </span><Router>
                    <Link to='/register'>register</Link>
                </Router>
            </>
        );
    }
}

const mapStateToProps = state => ({
    isLoading: securitySelector.getIsLoading(state),
    authFailed: securitySelector.getAuthFailed(state)
});

const mapDispatchToProps = {
    dispatchAuthenticate
};

export const LoginContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(Login);

