import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { notificationSelector } from "../../../state-management/module/rootSelectors";
import { resetNotification } from "../../../state-management/module/notification/notificationAction";
import { Message } from 'primereact/message';
import { Sidebar } from 'primereact/sidebar';

class Notification extends Component {
    static propTypes = {
        isOpen: PropTypes.bool.isRequired,
        resetNotification: PropTypes.func.isRequired,
        message: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired
    };

    constructor(props) {
        super(props);
        this.handleClose = this.handleClose.bind(this);
    }

    handleClose(e) {
        const { resetNotification } = this.props;
        resetNotification();
    }

    render() {
        const { isOpen, message, type } = this.props;
        return (
            <Sidebar visible={isOpen} position="top" baseZIndex={1000000} onHide={() => this.handleClose()}>
                <Message severity={type} text={message} />
            </Sidebar>
        );
    }
}

const mapStateToProps = state => ({
    isOpen: notificationSelector.getIsOpen(state),
    message: notificationSelector.getMessage(state),
    type: notificationSelector.getNotificationType(state)
});

const mapDispatchToProps = {
    resetNotification
};

export const NotificationContainer = connect(
    mapStateToProps,
    mapDispatchToProps
)(Notification);
