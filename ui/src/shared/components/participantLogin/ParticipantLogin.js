import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { securitySelector } from "../../../state-management/module/rootSelectors";
import { participantAuthenticate } from "../../../state-management/module/security/securityAction";
import { historyPropTypes } from 'history-prop-types';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Checkbox } from 'primereact/checkbox';

const initialState = {
    formValues: {
        displayName: '',
        emailId: '',
        isSpectator: 'N'
    }
};

class ParticipantLogin extends Component {
    static propTypes = {
        isLoading: PropTypes.bool.isRequired,
        participantAuthenticate: PropTypes.func.isRequired,
        history: PropTypes.shape(historyPropTypes).isRequired
    };

    constructor(props) {
        super(props);
        this.state = {
            ...initialState
        };
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleInputChange(e) {
        let valueRef;
        if (e.target.type === 'checkbox') {
            valueRef = e.target.checked ? 'Y' : 'N';
        } else {
            valueRef = e.target.value;
        }
        this.setState(prevState => ({
            formValues: {
                ...prevState.formValues,
                [String(e.target.id)]: valueRef
            }
        }));
    }

    handleSubmit(e) {
        const { participantAuthenticate, history, location } = this.props;
        const { formValues } = this.state;
        const returnRoute = location.search && location.search.indexOf('?redirect=') > -1 ? location.search.split('?redirect=')[1] : null;

        participantAuthenticate(formValues, history, returnRoute);
    }

    render() {
        const { formValues } = this.state;
        return (
            <>
                <h1>Participant Login</h1>
                <br /><br />

                <div className="p-field">
                    <label htmlFor="displayName" className="">Display Name&nbsp;&nbsp;</label>
                    <InputText id="displayName" key="displayName" aria-describedby="displayName-help" className=""
                        value={formValues.displayName}
                        onChange={this.handleInputChange}
                    />
                </div><br/>
                <div className="p-field">
                    <label htmlFor="emailId" className="">Email Id&nbsp;&nbsp;</label>
                    <InputText id="emailId" key="emailId" aria-describedby="emailId-help" className=""
                        value={formValues.emailId}
                        onChange={this.handleInputChange}
                    />
                </div><br/>

                <div className="p-field">
                    <label htmlFor="isSpectator">Is Spectator&nbsp;&nbsp;</label>
                    <Checkbox id="isSpectator" key="isSpectator"
                        checked={formValues.isSpectator === 'Y' ? true : false}
                        onChange={this.handleInputChange} 
                    />
                </div><br/>

                <Button label="Submit" key="Submit" onClick={this.handleSubmit} />
            </>
        );
    }
}

const mapStateToProps = state => ({
    isLoading: securitySelector.getIsLoading(state),
});

const mapDispatchToProps = {
    participantAuthenticate
};

export const ParticipantLoginContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(ParticipantLogin);

