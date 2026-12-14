import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { securitySelector } from "../../state-management/module/rootSelectors";
import { activateUser } from "../../state-management/module/security/securityAction";
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { isEmpty, isValidEmail } from '../../shared/utils/validationUtil';

const initialState = {
    formValues: {
        emailId: ''
    }
};
const requiredField = {
    emailId: true
}
class Admin extends Component {
    static propTypes = {
        isLoading: PropTypes.bool.isRequired,
        activateUser: PropTypes.func.isRequired,
    };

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
        const val = (e.target.id === 'emailId') ? String(e.target.value).toLowerCase() : e.target.value;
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
            if (fieldArr[i] === 'emailId' && !isValidEmail(this.state.formValues[fieldArr[i]])) {
                this.setState({ formValid: false });
                return;
            }
        }
        this.setState({ formValid: true });
    }

    handleSubmit(e) {
        const { activateUser } = this.props;
        const { formValues } = this.state;
        activateUser(formValues);
    }

    render() {
        const { formValues, formValid } = this.state;
        return (
            <>
                <h1>Activate User</h1>
                <br /><br />

                <div className="p-field">
                    <label htmlFor="emailId" className="">Email Id tobe Activated&nbsp;*&nbsp;</label>
                    <InputText id="emailId" key="emailId" aria-describedby="emailId-help" className=""
                        value={formValues.emailId}
                        onChange={this.handleInputChange}
                    />
                </div><br/>
                
                <Button disabled={!formValid} label="Submit" key="Submit" onClick={this.handleSubmit} /><br /><br />
            </>
        );
    }
}

const mapStateToProps = state => ({
    isLoading: securitySelector.getIsLoading(state),
});

const mapDispatchToProps = {
    activateUser
};

export const AdminContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(Admin);

