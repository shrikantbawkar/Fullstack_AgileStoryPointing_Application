import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { configSelector } from "../../../state-management/module/rootSelectors";
import { fetchPointLookup } from "../../../state-management/module/config/configAction";

class Config extends Component {
    static propTypes = {
        isLoading: PropTypes.bool.isRequired,
        pointLookup: PropTypes.instanceOf(Object).isRequired,
        fetchPointLookup: PropTypes.func.isRequired
    };

    constructor(props) {
        super(props);
    }

    componentDidMount() {
        // const { fetchPointLookup } = this.props;
        // fetchPointLookup();
    }

    render() {
        return (
            <></>
        );
    }
}

const mapStateToProps = state => ({
    isLoading: configSelector.getIsLoading(state),
    pointLookup: configSelector.getPointLookup(state)
});

const mapDispatchToProps = {
    fetchPointLookup
};

export const ConfigContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(Config);
