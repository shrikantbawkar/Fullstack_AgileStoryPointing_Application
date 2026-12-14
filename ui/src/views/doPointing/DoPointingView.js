import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { historyPropTypes } from 'history-prop-types';
import { Dropdown } from 'primereact/dropdown';
import './DoPointing.css';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';

export class DoPointingView extends Component {
    static propTypes = {
        isLoading: PropTypes.bool.isRequired,
        history: PropTypes.shape(historyPropTypes).isRequired,
        updateStoryPoint: PropTypes.func.isRequired,
        updateGame: PropTypes.func.isRequired,
        fetchStories: PropTypes.func.isRequired,
        inActivateParticipant: PropTypes.func.isRequired,
        addPoint: PropTypes.func.isRequired,
        resetPoints: PropTypes.func.isRequired,
        fetchParticipants: PropTypes.func.isRequired,
        participantInfo: PropTypes.instanceOf(Object).isRequired,
        userInfo: PropTypes.instanceOf(Object).isRequired,
        game: PropTypes.instanceOf(Object).isRequired,
        participants: PropTypes.arrayOf(Object).isRequired,
        pointedTransactions: PropTypes.arrayOf(Object).isRequired,
        pointLookup: PropTypes.instanceOf(Object).isRequired
    };

    refreshDataTimer;

    constructor(props) {
        super(props);

        this.state = {
            selectedStory: null,
            selectedPoint: null,
            setedPoint: null,
            isCardFlipped: null
        };
        this.goCreateNewStory = this.goCreateNewStory.bind(this);
        this.selectStory = this.selectStory.bind(this);
        this.selectPoint = this.selectPoint.bind(this);
        this.goGameDetail = this.goGameDetail.bind(this);
        this.handleDropdownChange = this.handleDropdownChange.bind(this);
        this.setPoint = this.setPoint.bind(this);
        this.flipCards = this.flipCards.bind(this);
        this.doRefresh = this.doRefresh.bind(this);
        this.doReset = this.doReset.bind(this);
        this.finalizeGame = this.finalizeGame.bind(this);
        this.inActivateParticipant = this.inActivateParticipant.bind(this);
    }

    componentDidMount() {
        const { fetchStories, fetchParticipants, match, participantInfo } = this.props;
        // fetchGame(match && match.params && match.params.id);
        fetchStories({ gameId: match && match.params && match.params.id }, participantInfo.id);
        fetchParticipants(match && match.params && match.params.id);
        this.refreshDataTimer = setInterval(
            () => this.doRefresh(),
            5000
        );
    }

    componentWillUnmount() {
        clearInterval(this.refreshDataTimer);
        // console.log("componentWillUnmount");  //nothing happens
    }

    inActivateParticipant(participantRef) {
        const { inActivateParticipant } = this.props;
        inActivateParticipant(participantRef);
    }

    doRefresh() {
        const { fetchParticipants, match } = this.props;
        fetchParticipants(match && match.params && match.params.id);
    }

    selectStory(id) {
        const { updateGame, game, userInfo } = this.props;
        if (userInfo && userInfo.id !== null) {
            this.setState({ selectedStory: id });
            this.setState({ isCardFlipped: 'N' });
            updateGame({
                ...game,
                isCardFlipped: 'N',
                selectedStoryToPoint: id
            });
            this.doReset(id);
        }
    }

    doReset(id) {
        const { resetPoints, match, participants } = this.props;
        const transactionsArr = [];
        for (let i = 0 ; i < participants.length ; i++) {
            if (participants[i].isActive === 'Y') {
                transactionsArr.push(
                    {
                        gameId: Number(match && match.params && match.params.id),
                        storyId: id,
                        participantId: participants[i].id,
                        point: null
                    }
                );
            }
        }
        resetPoints(transactionsArr);
    }

    finalizeGame() {
        const { updateGame, game } = this.props;
        updateGame({
            ...game,
            isFinalized: 'Y'
        }, true);
    }
    
    flipCards() {
        const { updateGame, game } = this.props;
        const { selectedStory, isCardFlipped } = this.state;
        const isCardFlippedRef = isCardFlipped === null ? game.isCardFlipped : isCardFlipped;
        this.setState({ isCardFlipped: isCardFlippedRef === 'N' ? 'Y' : 'N' }, () => {
            updateGame({
                ...game,
                isCardFlipped: this.state.isCardFlipped,
                selectedStoryToPoint: selectedStory === null ? game.selectedStoryToPoint : selectedStory
            });
        });
    }

    setPoint() {
        const { updateStoryPoint, stories, game } = this.props;
        const { selectedStory, setedPoint } = this.state;
        const selectedStoryToPoint = selectedStory === null ? game.selectedStoryToPoint : selectedStory;
        const findSelectedStory = stories.find((stry) => stry.id === selectedStoryToPoint);

        updateStoryPoint({
            ...findSelectedStory,
            isFinalized: 'Y',
            point: setedPoint.code
        })
    }
    selectPoint(point) {
        const { addPoint, match, participantInfo, game } = this.props;
        const { selectedStory } = this.state;
        this.setState({ selectedPoint: point });
        addPoint({
            gameId: Number(match && match.params && match.params.id),
            storyId: selectedStory === null ? game.selectedStoryToPoint : selectedStory,
            participantId: participantInfo.id,
            point
        })
    }

    handleDropdownChange(e) {
        this.setState({ setedPoint: e.value });
    }

    goCreateNewStory() {
        const { history, match } = this.props;
        history.push(`/create-story/${match && match.params && match.params.id}?return=point`);
    }
    goGameDetail() {
        const { history, match } = this.props;
        history.push(`/game-detail/${match && match.params && match.params.id}`);
    }
    render() {
        const { game, pointLookup, stories, userInfo, pointedTransactions, participants, participantInfo } = this.props;
        const { selectedPoint, setedPoint, isCardFlipped } = this.state;
        const isCardFlippedRef = isCardFlipped === null ?  game.isCardFlipped : isCardFlipped;
        const selectedStory = this.state.selectedStory === null ? game.selectedStoryToPoint : this.state.selectedStory;
        const selectedStoryRef = selectedStory === null || selectedStory === '' ? null :
            stories ? stories.find(story => story.id === selectedStory) : null;
        const accessDisabled = userInfo && userInfo.id === null;
        let pointingOptions = [];
        if (game.pointingTypeCode && pointLookup) {
            pointLookup[game.pointingTypeCode].sort((a, b) => (a.sequence > b.sequence) ? 1 : -1);
            pointLookup[game.pointingTypeCode].forEach(pointObj => {
                pointingOptions.push({
                    name: pointObj.lkpValue,
                    code: pointObj.lkpValue
                });
            });
        }
        return (
            <>
                <div className="pointing-container p-grid">
                    <div className="pointing-wrapper p-col-10">
                        <div className="pointing-header p-text-left">
                            <div className="game-detail-btn">
                                <Button disabled={accessDisabled} label="Game Detail" onClick={this.goGameDetail} />&nbsp;&nbsp;
                                <Button disabled={accessDisabled} label={isCardFlippedRef === "Y" ? "Hide Cards" : "Flip Cards"} onClick={this.flipCards} />&nbsp;&nbsp;
                                <Button disabled={accessDisabled} label="Reset" onClick={() => this.doReset(selectedStory)} />&nbsp;&nbsp;
                                <Button disabled={accessDisabled} label="Finalize Game" onClick={this.finalizeGame} />&nbsp;&nbsp;
                                <Button icon="pi pi-refresh" onClick={this.doRefresh} />&nbsp;&nbsp;
                                {!accessDisabled && selectedStory === null ? <>&nbsp;&nbsp;<Message severity="warn" text="Please select story tobe pointed!" /></> :
                                    <>
                                        {selectedStoryRef !== null && typeof selectedStoryRef !== 'undefined' ? <div className="story-desc-container p-d-inline-flex">{`${selectedStoryRef.storyDesc}`}</div> : <></>}
                                    </>
                                }
                            </div>
                        </div><br />
                        {pointedTransactions && pointedTransactions.length > 0 ? 
                            <div className="p-grid pointing-participants-container">
                                {
                                    pointedTransactions.map(transaction => {
                                        const participantObj = participants.find(participant => participant.id === transaction.participantId);
                                        const participantName = participantObj && participantObj.displayName;
                                        if (participantObj.isActive === 'N') {
                                            return <React.Fragment key={transaction.id}></React.Fragment>
                                        } else {
                                            return <div key={transaction.id} className="p-col participant-default">
                                                <div className="box">
                                                    {!accessDisabled && participantObj.id !== participantInfo.id ?
                                                        <div className="delete-participant" onClick={() => this.inActivateParticipant(participantObj)}>
                                                            <i className="pi pi-times-circle"></i>
                                                        </div>
                                                    : <></>}
                                                    <div className="participant-name-holder">{participantName}</div>
                                                    <div className="point-holder">{
                                                        isCardFlippedRef === "Y" || !accessDisabled ?
                                                            transaction.point !== null && transaction.point !== "" ? transaction.point : "_"
                                                            : "?"
                                                    }</div>
                                                    {isCardFlippedRef === "N" && !accessDisabled && (transaction.point === null || transaction.point === "")?
                                                        <div className="not-point-holder">* Not pointed yet</div> : <></>
                                                    }
                                                </div>
                                            </div>;
                                        }
                                    })
                                }
                            </div>
                        : <></>}
                        {game.pointingTypeCode && pointLookup ? 
                            <div className="p-grid pointing-cards-container">
                                {
                                    pointLookup[game.pointingTypeCode].map(col => {
                                        const classNameRef = col.lkpValue === selectedPoint ? 'p-col point-selected' : 'p-col point-default'
                                        return <div onClick={(e) => {
                                            this.selectPoint(col.lkpValue);
                                        }} key={col.id} className={classNameRef}>
                                            <div className="box">{col.lkpValue}</div>
                                        </div>;
                                    })
                                }
                            </div>
                        : <></>}
                    </div>
                    <div className="story-wrapper p-col-2">
                    <   div className="set-point">
                            <Dropdown disabled={accessDisabled} optionLabel="code" placeholder="Set Point"
                                value={setedPoint}
                                options={pointingOptions}
                                onChange={this.handleDropdownChange}
                            />&nbsp;&nbsp;
                            <Button disabled={selectedStory === null || setedPoint === null || accessDisabled} label="Set Point" onClick={this.setPoint} />
                        </div>
                        {stories ? 
                            <div className="story-holder">
                                {
                                    stories.map(story => {
                                        const classNameRef = story.id === selectedStory ? 'pointing-story-selected' : 'pointing-story-default'
                                        return <div onClick={(e) => {
                                            this.selectStory(story.id);
                                        }} key={story.id} className={classNameRef}>
                                            {story.id === selectedStory ? <i className="pi pi-caret-right"></i> : <></>}
                                            <div className="pointing-story-name">{story.storyName}</div>
                                            <div className="pointing-story-point">
                                                {story.isFinalized === 'Y' ? <><i className="finalized-icon pi pi-check-circle"></i>&nbsp;</> : <></>}{story.point}
                                            </div>
                                        </div>
                                    })
                                }
                            </div>
                        : <></>}
                        <div className="create-story-holder">
                            <Button disabled={accessDisabled} label="Create New Story" onClick={this.goCreateNewStory} />
                        </div>
                    </div>
                </div>
            </>
        );
    }
}
