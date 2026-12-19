import type { TimelineTokenSections } from '@diatonicuix/themes/types/timeline';

export * from '@diatonicuix/themes/types/timeline';

declare const event: TimelineTokenSections.Event;
declare const horizontal: TimelineTokenSections.Horizontal;
declare const vertical: TimelineTokenSections.Vertical;
declare const eventMarker: TimelineTokenSections.EventMarker;
declare const eventConnector: TimelineTokenSections.EventConnector;
declare const _default: {
    event: TimelineTokenSections.Event;
    horizontal: TimelineTokenSections.Horizontal;
    vertical: TimelineTokenSections.Vertical;
    eventMarker: TimelineTokenSections.EventMarker;
    eventConnector: TimelineTokenSections.EventConnector;
};

export { _default as default, event, eventConnector, eventMarker, horizontal, vertical };
