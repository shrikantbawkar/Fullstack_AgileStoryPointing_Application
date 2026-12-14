import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { getDisplayName } from 'recompose';
import _ from 'lodash';
import { securitySelector } from "../../../state-management/module/rootSelectors";
import { dispatchAuthenticate } from "../../../state-management/module/security/securityAction";

export default function withSecurity(ComponentToWrap) {
    class Apploader extends Component {
        static displayName = `withSecurity(${getDisplayName(ComponentToWrap)})`;

        static propTypes = {
            isLoading: PropTypes.bool.isRequired,
            isAuthenticated: PropTypes.bool.isRequired,
            dispatchAuthenticate: PropTypes.func.isRequired
        };

        componentDidMount() {
            const { dispatchAuthenticate } = this.props;

            // dispatchAuthenticate();
        }

        render() {
            const { isLoading, isAuthenticated } = this.props;
            if (isLoading) {
                return <div>Loading...</div>;
            }

            if (isAuthenticated) {
                return <ComponentToWrap {..._.omit(this.props, ['dispatchAuthenticate', 'isError'])} />;
            }

            return <ComponentToWrap {..._.omit(this.props, ['dispatchAuthenticate', 'isError'])} />;
            // return (
            //     <div>You  do not have privileges to access this page</div>
            // );
        }
    }
    
    const mapStateToProps = state => ({
        isAuthenticated: securitySelector.getIsAuthenticated(state),
        isLoading: securitySelector.getIsLoading(state)
    });

    const mapDispatchToProps = {
        dispatchAuthenticate
    };

    return connect(
        mapStateToProps,
        mapDispatchToProps
    )(Apploader);
}
