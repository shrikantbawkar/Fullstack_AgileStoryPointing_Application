import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { historyPropTypes } from 'history-prop-types';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import { isEmpty } from '../../shared/utils/validationUtil';

const initialState = {
    formValues: {
        storyName: '',
        storyDesc: '',
        point: null
    }
};
const requiredField = {
    storyName: true,
    storyDesc: true,
    point: false
}
export class CreateStoryView extends Component {
    static propTypes = {
        isLoading: PropTypes.bool.isRequired,
        history: PropTypes.shape(historyPropTypes).isRequired,
        createStory: PropTypes.func.isRequired,
        userInfo: PropTypes.instanceOf(Object).isRequired
    };

    constructor(props) {
        super(props);

        this.state = {
            formValid: false,
            ...initialState
        };
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.goStoryDashboard = this.goStoryDashboard.bind(this);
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

    validate() {
        const fieldArr = Object.keys(initialState.formValues);
        for (let i = 0 ; i < fieldArr.length ; i++) {
            if (requiredField[fieldArr[i]] && isEmpty(this.state.formValues[fieldArr[i]])) {
                this.setState({ formValid: false });
                return;
            }
        }
        this.setState({ formValid: true });
    }

    handleSubmit(e) {
        const { createStory, userInfo, history, match, location } = this.props;
        const { formValues } = this.state;
        const returnRoute = location.search && location.search.indexOf('?return=') > -1 ? location.search.split('?return=')[1] : null;
        createStory({
            storyOwnerId: userInfo.id,
            ...formValues,
            gameId: match && match.params && match.params.id
        }, history, returnRoute);
    }

    goStoryDashboard() {
        const { history, match, location } = this.props;
        const returnRoute = location.search && location.search.indexOf('?return=') > -1 ? location.search.split('?return=')[1] : null;
        const returnRouteRef = returnRoute === 'point' ? 'do-pointing' : 'game-detail';
        history.push(`/${returnRouteRef}/${match && match.params && match.params.id}`);
    }
    
    render() {
        const { formValues, formValid } = this.state;
        return (
            <>
                <h1>Create New Story</h1>

                <div className="p-field">
                    <label htmlFor="storyName" className="">Story Name&nbsp;*&nbsp;</label>
                    <InputText id="storyName" key="storyName" aria-describedby="storyName-help" className=""
                        value={formValues.storyName}
                        onChange={this.handleInputChange}
                    />
                </div><br/>

                <div className="p-field">
                    <label htmlFor="storyDesc" className="textarea-label">Story Description&nbsp;*&nbsp;</label>
                    <InputTextarea id="storyDesc" value={formValues.storyDesc} onChange={this.handleInputChange} rows={5} cols={30} />
                </div><br/>

                <div className="p-field">
                    <label htmlFor="point" className="">Point&nbsp;&nbsp;</label>
                    <InputNumber id="point" mode="decimal"
                        useGrouping={false}
                        value={formValues.point}
                        onValueChange={
                            (e) => {
                                this.handleInputChange(e)
                        }} 
                    />
                </div><br/>

                <Button disabled={!formValid} label="Create Story" key="Submit" onClick={this.handleSubmit} />&nbsp;&nbsp;
                <Button label="Cancel" className="p-button-outlined" onClick={this.goStoryDashboard} />

            </>
        );
    }
}
