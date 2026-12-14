import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { historyPropTypes } from 'history-prop-types';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { isEmpty } from '../../shared/utils/validationUtil';

const initialState = {
    formValues: {
        gameName: '',
        gameDesc: '',
        velocity: null
    }
};
const requiredField = {
    gameName: true,
    gameDesc: true,
    velocity: false
}
export class CreateGameView extends Component {
    static propTypes = {
        isLoading: PropTypes.bool.isRequired,
        history: PropTypes.shape(historyPropTypes).isRequired,
        createGame: PropTypes.func.isRequired,
        userInfo: PropTypes.instanceOf(Object).isRequired
    };

    constructor(props) {
        super(props);

        this.state = {
            formValid: false,
            ...initialState,
            selectedPointType: null,
            pointingTypeCodeOptions: [
                { name: 'Fibonacci', code: 'FIBONACCI' },
                { name: 'Modified Fibonacci', code: 'MODIFIED_FIBONACCI' },
                { name: 'T Shirts', code: 'T_SHIRTS' },
                { name: 'Power Two', code: 'POWER_TWO' }
            ]
        };
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleDropdownChange = this.handleDropdownChange.bind(this);
        this.goDashboard = this.goDashboard.bind(this);
        this.validate = this.validate.bind(this);
    }

    handleInputChange(e) {
        this.setState(prevState => ({
            formValues: {
                ...prevState.formValues,
                [String(e.target.id)]: e.target.value
            }
        }), this.validate);
    }

    handleDropdownChange(id, e) {
        this.setState({ selectedPointType: e.value }, this.validate);
    }

    validate() {
        const fieldArr = Object.keys(initialState.formValues);
        for (let i = 0 ; i < fieldArr.length ; i++) {
            if (requiredField[fieldArr[i]] && isEmpty(this.state.formValues[fieldArr[i]])) {
                this.setState({ formValid: false });
                return;
            }
        }
        if (isEmpty(this.state.selectedPointType)) {
            this.setState({ formValid: false });
            return;
        }
        this.setState({ formValid: true });
    }

    handleSubmit(e) {
        const { createGame, userInfo, history } = this.props;
        const { formValues, selectedPointType } = this.state;
        createGame({
            gameOwnerId: userInfo.id,
            ...formValues,
            pointingTypeCode: selectedPointType.code
        }, history);
    }

    goDashboard() {
        const { history } = this.props;
        history.push('/dashboard');
    }
    
    render() {
        const { formValues, selectedPointType, formValid } = this.state;
        return (
            <>
                <h1>Create New Game</h1>

                <div className="p-field">
                    <label htmlFor="gameName" className="">Game Name&nbsp;*&nbsp;</label>
                    <InputText id="gameName" key="gameName" aria-describedby="gameName-help" className=""
                        value={formValues.gameName}
                        onChange={this.handleInputChange}
                    />
                </div><br/>

                <div className="p-field">
                    <label htmlFor="gameDesc" className="textarea-label">Game Description&nbsp;*&nbsp;</label>
                    <InputTextarea id="gameDesc" value={formValues.gameDesc} onChange={this.handleInputChange} rows={5} cols={30} />
                </div><br/>

                <div className="p-field">
                    <label htmlFor="velocity" className="">Velocity&nbsp;&nbsp;</label>
                    <InputNumber id="velocity" mode="decimal"
                        useGrouping={false}
                        value={formValues.velocity}
                        onValueChange={
                            (e) => {
                                this.handleInputChange(e)
                        }} 
                    />
                </div><br/>

                <div className="p-field">
                    <label htmlFor="pointingTypeCode" className="">Point Type&nbsp;*&nbsp;</label>
                    <Dropdown optionLabel="code" placeholder="Select Point Type"
                        value={selectedPointType}
                        options={this.state.pointingTypeCodeOptions}
                        onChange={(e) => this.handleDropdownChange('pointingTypeCode', e)}
                    />
                </div><br/><br/>

                <Button disabled={!formValid} label="Create Game" key="Submit" onClick={this.handleSubmit} />&nbsp;&nbsp;
                <Button label="Cancel" className="p-button-outlined" onClick={this.goDashboard} />

            </>
        );
    }
}
