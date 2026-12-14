import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { historyPropTypes } from 'history-prop-types';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { dashboardColumns } from './config/config';
import { Link } from 'react-router-dom';

export class DashboardView extends Component {
    static propTypes = {
        isLoading: PropTypes.bool.isRequired,
        history: PropTypes.shape(historyPropTypes).isRequired,
        games: PropTypes.arrayOf(Object).isRequired,
        fetchGames: PropTypes.func.isRequired,
        userInfo: PropTypes.instanceOf(Object).isRequired
    };

    constructor(props) {
        super(props);
        this.dt = React.createRef();
        this.goCreateNewGame = this.goCreateNewGame.bind(this);
        this.goGameDetail = this.goGameDetail.bind(this);
        this.exportCSV = this.exportCSV.bind(this);
    }

    componentDidMount() {
        const { fetchGames, userInfo } = this.props;
        fetchGames({ id: userInfo.id });
    }

    goGameDetail(rowData) {
        const { history } = this.props;
        history.push(`/game-detail/${rowData.id}`);
    }

    goCreateNewGame() {
        const { history } = this.props;
        history.push('/create-game');
    }

    exportCSV() {
        this.dt.current.exportCSV();
    }
    render() {
        const { games } = this.props;
        const paginatorLeft = <Button type="button" icon="pi pi-refresh" className="p-button-text" />;
        const paginatorRight = <Button type="button" icon="pi pi-cloud" className="p-button-text" />;
        const header = <div style={{textAlign:'left'}} >
            <Button style={{float:'right'}} type="button" icon="pi pi-external-link" label="Export" onClick={this.exportCSV}></Button>
            <Button label="Create New Game" onClick={this.goCreateNewGame} />
        </div>
        const dynamicColumns = dashboardColumns.map((col,i) => {
            return <Column
                key={col.field}
                field={col.field}
                header={col.header}
                filter
                body={col.isHyperLink ? (rowData) =>
                    <Link to={`/game-detail/${rowData.id}`}>{String(rowData.id)}</Link>
                : null}
                filterPlaceholder={`Search by ${col.header}`}
                filterMatchMode={col.filterMatchMode}
            />;
        });
        const userActionTemplate = (rowData) => {
            return <>
                {/* <Button className="p-button-link" label="Game Detail" key="gameDetail" onClick={(e) => {
                    this.goGameDetail(rowData);
                }} /> */}
                {rowData.isFinalized === 'Y' ? <><i className="finalized-big-icon pi pi-check-circle"></i>&nbsp;&nbsp;</> : <></>}
                <Link to={`/do-pointing/${rowData.id}`}>Game Pointing</Link>
            </>
        }

        return (
            <>
                <h1>Welcome to Story Pointing Dashboard</h1>
                <div className="card">
                    <DataTable value={games} paginator
                        header={header} ref={this.dt}
                        paginatorTemplate="CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                        currentPageReportTemplate="Showing {first} to {last} of {totalRecords}" rows={10} rowsPerPageOptions={[10,20,50]}
                        paginatorLeft={paginatorLeft} paginatorRight={paginatorRight}>
                        {dynamicColumns}
                        <Column header="User Action" body={userActionTemplate} />
                    </DataTable>
                </div>
            </>
        );
    }
}
