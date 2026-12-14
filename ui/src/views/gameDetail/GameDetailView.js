import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { historyPropTypes } from 'history-prop-types';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { FileUpload } from 'primereact/fileupload';
import { gameDetailColumns } from './config/config';
import './GameDetailView.css';

export class GameDetailView extends Component {
    static propTypes = {
        isLoading: PropTypes.bool.isRequired,
        history: PropTypes.shape(historyPropTypes).isRequired,
        stories: PropTypes.arrayOf(Object).isRequired,
        fetchStories: PropTypes.func.isRequired,
        userInfo: PropTypes.instanceOf(Object).isRequired,
        updateGame: PropTypes.func.isRequired,
        fetchGame: PropTypes.func.isRequired,
        game: PropTypes.instanceOf(Object).isRequired,
        createBulkStories: PropTypes.func.isRequired
    };

    constructor(props) {
        super(props);
        this.dt = React.createRef();
        this.exportCSV = this.exportCSV.bind(this);
        this.goDoPointing = this.goDoPointing.bind(this);
        this.goCreateNewStory = this.goCreateNewStory.bind(this);
        this.onUpload = this.onUpload.bind(this);
        this.finalizeGame = this.finalizeGame.bind(this);
    }

    componentDidMount() {
        const { fetchStories, fetchGame, match } = this.props;
        fetchStories({ gameId: match && match.params && match.params.id });
        fetchGame(match && match.params && match.params.id);
    }

    finalizeGame() {
        const { updateGame, game } = this.props;
        updateGame({
            ...game,
            isFinalized: 'Y'
        }, true);
    }

    onUpload(e) {
        const { createBulkStories, userInfo, match } = this.props;
        const file = e.files[0];
        const fileReader = new FileReader();
        fileReader.onload = () => {
            const storyArr = fileReader.result.split('\n');
            const bulkStoryArr = [];
            // console.log('fileReader.result 1', storyArr);

            for(let i = 1 ; i < storyArr.length ; i++) {
                let arr;
                const arr1 = storyArr[i].substring(1, storyArr[i].length-1).split('","');
                if (typeof arr1[1] !== 'undefined' && typeof arr1[2] !== 'undefined' && typeof arr1[3] !== 'undefined') {
                    arr = arr1;
                } else {
                    arr = storyArr[i].substring(0, storyArr[i].length-1).split('\t');
                }
                if (typeof arr[1] !== 'undefined' && typeof arr[2] !== 'undefined' && typeof arr[3] !== 'undefined') {
                    bulkStoryArr.push({
                        storyOwnerId: userInfo.id,
                        storyName: arr[1],
                        storyDesc: arr[2],
                        point: arr[3] === '' || isNaN(arr[3]) ? null : Number(arr[3]),
                        gameId: match && match.params && match.params.id
                    });
                }
            }
            // console.log('fileReader.result 2', bulkStoryArr);
            createBulkStories(bulkStoryArr);
        };
        fileReader.readAsText(file);
    }
    goDoPointing() {
        const { history, match } = this.props;
        history.push(`/do-pointing/${match && match.params && match.params.id}`);
    }

    goCreateNewStory() {
        const { history, match } = this.props;
        history.push(`/create-story/${match && match.params && match.params.id}?return=gameDetail`);
    }

    exportCSV() {
        this.dt.current.exportCSV();
    }
    render() {
        const { stories } = this.props;
        const paginatorLeft = <Button type="button" icon="pi pi-refresh" className="p-button-text" />;
        const paginatorRight = <Button type="button" icon="pi pi-cloud" className="p-button-text" />;
        const header = <div style={{textAlign:'left'}}>
            <Button style={{float:'right'}} type="button" icon="pi pi-external-link" label="Export" onClick={this.exportCSV}></Button>

            <Button label="Do Pointing" onClick={this.goDoPointing} />&nbsp;&nbsp;
            <Button label="Create New Story" onClick={this.goCreateNewStory} />&nbsp;&nbsp;
            <Button label="Finalize Game" onClick={this.finalizeGame} />&nbsp;&nbsp;
            <FileUpload mode="basic" name="demo[]" accept=".csv" maxFileSize={1000000} className="story-upload"
                auto customUpload uploadHandler={this.onUpload} chooseLabel="Import" />
        </div>;
        const dynamicColumns = gameDetailColumns.map((col,i) => {
            return <Column
                key={col.field}
                field={col.field}
                header={col.header}
                filter
                body={col.isCustom ? (rowData) =>
                    <>
                        {rowData.isFinalized === 'Y' ? <><i className="finalized-big-icon pi pi-check-circle"></i>&nbsp;</> : <></>}{rowData[col.field]}
                    </>
                : null}
                filterPlaceholder={`Search by ${col.header}`}
                filterMatchMode={col.filterMatchMode}
            />;
        });

        return (
            <>
                <h1>Game Details</h1>
                <div className="card">
                    <DataTable value={stories} paginator
                        header={header} ref={this.dt}
                        paginatorTemplate="CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                        currentPageReportTemplate="Showing {first} to {last} of {totalRecords}" rows={10} rowsPerPageOptions={[10,20,50]}
                        paginatorLeft={paginatorLeft} paginatorRight={paginatorRight}>
                        {dynamicColumns}
                    </DataTable>
                </div>
            </>
        );
    }
}
