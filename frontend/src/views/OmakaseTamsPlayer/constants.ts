import { Mode } from "@cloudscape-design/global-styles";
import {
  MarkerOnMarkerTrackLaneStyle,
  TimelineStyle,
  TimelineLaneStyle,
  ScrubberLaneStyle,
  TextLabelStyle,
  TextTrackLaneStyle,
  ThumbnailTrackLaneStyle,
  ScrollbarLaneStyle,
  ImageButtonConfig,
} from "@byomakase/omakase-player";
import chatboxActiveSvg from "@/assets/chatbox-active.svg";
import chatboxSvg from "@/assets/chatbox.svg";
import chevronDownSvg from "@/assets/chevron-down.svg";
import chevronRightSvg from "@/assets/chevron-right.svg";
import soundActiveButton from "@/assets/sound-active-button.svg";
import soundInactiveButton from "@/assets/sound-inactive-button.svg";

const FONT_CONFIG = {
  fontFamily: `"Nunito Sans", sans-serif`,
  fontStyle: "400",
};

// Guard rail on the initial load: some flows are very large, and an unbounded TAMS request makes the
// player page every segment. Passed as `duration` — see the note in `useOmakasePlayer`. This is the
// same 300 the library would apply by default, stated explicitly so it is ours rather than theirs.
export const INITIAL_LOAD_MAX_SECONDS = 300;

export const TIME_RANGE_PICKER_CONFIG = {
  numberOfSegments: 6,
  maxSliderRange: 1800,
  segmentSize: 600,
};

const TIMELINE_DIMENSIONS = {
  // `stageMinHeight` in 0.25.4
  minHeight: 200,
  headerHeight: 10,
  footerHeight: 50,
  footerMarginTop: 1,
  leftPaneWidth: 235,
  rightPaneMarginLeft: 20,
  rightPaneMarginRight: 20,
  rightPaneClipPadding: 20,
};

// In 0.25.4 the horizontal zoom scrollbar was part of the timeline itself, drawn in the footer
// and styled through these `scrollbar*` keys on `TimelineStyle`. In 1.x it is a lane you add
// yourself (`ScrollbarLane`, see `addScrollbarLane`), and the keys moved to its lane style —
// unchanged in name, so this config carries over as-is.
const SCROLLBAR_CONFIG = {
  scrollbarHeight: 15,
  scrollbarBackgroundFillOpacity: 0.3,
  scrollbarHandleBarOpacity: 0.7,
  scrollbarHandleOpacity: 1,
};

const PLAYHEAD_CONFIG = {
  playheadBufferedOpacity: 1,
  playheadBackgroundOpacity: 1,
  playheadTextYOffset: -14,
  playheadLineWidth: 2,
  playheadSymbolHeight: 12,
  playheadScrubberHeight: 9,
  playheadPlayProgressOpacity: 1,
  playheadTextFill: "rgb(0,0,0,0)",
};

const SCRUBBER_CONFIG = {
  scrubberSymbolHeight: 12,
  scrubberTextYOffset: -15,
  scrubberMarginBottom: 1,
};

const LANE_CONFIG = {
  marginBottom: 1,
  height: 50,
  descriptionTextFontSize: 12,
};

export const LANE_LABEL_CONFIG = {
  width: 150,
  height: 42,
  margin: [0, 0, 0, 10] as [number, number, number, number],
};

const SCRUBBER_LANE_CONFIG = {
  leftBackgroundOpacity: 1,
  rightBackgroundOpacity: 1,
  backgroundOpacity: 0.1,
  marginBottom: 1,
  descriptionTextFontSize: 20,
};

const THUMBNAIL_LANE_CONFIG = {
  height: 70,
};

// 0.25.4 carried marker shape/opacity on each `PeriodMarker`'s own style. In 1.x only
// `markerColor` stays per-marker; everything else moved up to the lane style
// (`MarkerOnMarkerTrackLaneStyle`, mixed into `MarkerTrackLaneStyle`). We already applied a
// single style to every marker in a lane, so the values map across one-for-one.
export const SEGMENT_MARKER_LANE_STYLE: Partial<MarkerOnMarkerTrackLaneStyle> =
  {
    markerSymbol: "triangle",
    markerSymbolSize: 15,
    markerAreaOpacity: 0.2,
    markerLineOpacity: 0.5,
    markerHandleAreaOpacity: 0.5,
    markerRenderType: "default",
  };

// Shape and opacity only. Split out from the lane style below because per-marker id rules must not
// carry `markerRenderType` — that is the key `useMarkerFocusStyles` toggles at the same cascade
// level to draw the selection band, and a competing id rule would clobber it.
export const SEGMENTATION_MARKER_SHAPE: Partial<MarkerOnMarkerTrackLaneStyle> =
  {
    markerSymbol: "square",
    markerSymbolSize: 15,
    markerAreaOpacity: 0.2,
    markerLineOpacity: 0.5,
    markerHandleAreaOpacity: 0.5,
  };

export const SEGMENTATION_MARKER_LANE_STYLE: Partial<MarkerOnMarkerTrackLaneStyle> =
  {
    ...SEGMENTATION_MARKER_SHAPE,
    markerRenderType: "default",
  };

const COLORS = {
  [Mode.Dark]: {
    general: {
      text: "hsl(0, 0%, 100%)",
      backgroundDarkest: "hsl(231, 24%, 21%)",
      backgroundDark: "hsl(236, 12%, 24%)",
      backgroundMedium: "hsl(229, 13%, 26%)",
      backgroundLight: "hsl(230, 12%, 31%)",
      scrollbarBackground: "hsl(234, 68%, 49%)",
      scrollbarHandle: "hsl(274, 53%, 37%)",
      scrollbarBorder: "hsl(275, 16%, 39%)",
      playheadPrimary: "hsl(184, 100%, 63%)",
      playheadBuffered: "hsl(238, 100%, 80%)",
      playheadBackground: "hsl(227, 12%, 57%)",
      scrubberDefault: "hsl(227, 31%, 77%)",
      scrubberSnapped: "hsl(106, 48%, 70%)",
      segmentationMarker: "hsl(198, 100%, 46%)",
      segmentationMarkerHighlighted: "hsl(353, 67%, 74%)",
    },
    marker: [
      "hsl(198, 100%, 46%)",
      "hsl(159, 88%, 57%)",
      "hsl(22, 88%, 57%)",
      "hsl(22, 24%, 72%)",
      "hsl(198, 23%, 57%)",
      "hsl(162, 43%, 57%)",
      "hsl(353, 67%, 74%)",
      "hsl(178, 81%, 71%)",
      "hsl(79, 78%, 64%)",
      "hsl(24, 59%, 62%)",
      "hsl(283, 70%, 77%)",
      "hsl(304, 44%, 85%)",
      "hsl(149, 66%, 93%)",
      "hsl(242, 58%, 67%)",
      "hsl(0, 0%, 81%)",
      "hsl(292, 95%, 45%)",
      "hsl(209, 86%, 46%)",
      "hsl(122, 73%, 55%)",
      "hsl(0, 90%, 63%)",
      "hsl(50, 95%, 56%)",
    ],
  },

  [Mode.Light]: {
    general: {
      text: "hsl(0, 0%, 0%)",
      backgroundDarkest: "hsl(231, 7%, 95%)",
      backgroundDark: "hsl(236, 4%, 95%)",
      backgroundMedium: "hsl(229, 4%, 95%)",
      backgroundLight: "hsl(230, 4%, 85%)",
      scrollbarBackground: "hsl(234, 58%, 37%)",
      scrollbarHandle: "hsl(274, 45%, 30%)",
      scrollbarBorder: "hsl(275, 8%, 32%)",
      playheadPrimary: "hsl(184, 85%, 38%)",
      playheadBuffered: "hsl(238, 85%, 66%)",
      playheadBackground: "hsl(227, 20%, 64%)",
      scrubberDefault: "hsl(227, 26%, 35%)",
      scrubberSnapped: "hsl(106, 41%, 42%)",
      segmentationMarker: "hsl(198, 85%, 65%)",
      segmentationMarkerHighlighted: "hsl(353, 57%, 33%)",
    },
    marker: [
      "hsl(198, 85%, 35%)",
      "hsl(159, 75%, 34%)",
      "hsl(22, 75%, 34%)",
      "hsl(22, 20%, 32%)",
      "hsl(198, 20%, 34%)",
      "hsl(162, 37%, 34%)",
      "hsl(353, 57%, 33%)",
      "hsl(178, 69%, 32%)",
      "hsl(79, 66%, 38%)",
      "hsl(24, 50%, 37%)",
      "hsl(283, 60%, 35%)",
      "hsl(304, 37%, 38%)",
      "hsl(149, 56%, 42%)",
      "hsl(242, 49%, 40%)",
      "hsl(0, 0%, 36%)",
      "hsl(292, 81%, 34%)",
      "hsl(209, 73%, 35%)",
      "hsl(122, 62%, 41%)",
      "hsl(0, 77%, 38%)",
      "hsl(50, 81%, 34%)",
    ],
  },
};

function buildThemeConfig(mode: Mode) {
  const colors = COLORS[mode].general;
  const markerColors = COLORS[mode].marker;

  return {
    text: {
      ...FONT_CONFIG,
      fill: colors.text,
    },

    colors: {
      // Timeline backgrounds
      background: colors.backgroundDark,

      // Lane backgrounds
      laneBackground: colors.backgroundDarkest,
      laneRightBackground: colors.backgroundLight,
      scrubberRightBackground: colors.backgroundMedium,

      // Scrollbar
      scrollbarBackground: colors.scrollbarBackground,
      scrollbarHandle: colors.scrollbarHandle,
      scrollbarBorder: colors.scrollbarBorder,

      // Playhead
      playhead: colors.playheadPrimary,
      playheadBuffered: colors.playheadBuffered,
      playheadBackground: colors.playheadBackground,
      playheadProgress: colors.scrollbarHandle, // Same purple as scrollbar

      // Scrubber
      scrubber: colors.scrubberDefault,
      scrubberSnapped: colors.scrubberSnapped,

      // Segmentation Marker
      segmentationMarker: colors.segmentationMarker,
      segmentationMarkerHighlighted: colors.segmentationMarkerHighlighted,
    },

    markerColors,

    timelineStyle: {
      ...TIMELINE_DIMENSIONS,
      ...PLAYHEAD_CONFIG,
      ...SCRUBBER_CONFIG,

      backgroundFill: colors.backgroundDark,
      backgroundOpacity: 1,
      headerBackgroundFill: colors.backgroundDark,
      footerBackgroundFill: colors.backgroundDark,
      footerBackgroundOpacity: 0.6,

      playheadFill: colors.playheadPrimary,
      playheadBufferedFill: colors.playheadBuffered,
      playheadBackgroundFill: colors.playheadBackground,
      playheadPlayProgressFill: colors.scrollbarHandle,

      scrubberFill: colors.scrubberDefault,
      scrubberSnappedFill: colors.scrubberSnapped,
    } as Partial<TimelineStyle>,

    // The lane fills the timeline footer (`footerHeight`) so the scrollbar ends up vertically
    // centred in it, as it was when the timeline drew the scrollbar in the footer itself. Its own
    // background has to be stated: the library's lane default is opaque white, which would paint a
    // white band across the footer.
    scrollbarLaneStyle: {
      ...SCROLLBAR_CONFIG,
      height: TIMELINE_DIMENSIONS.footerHeight,
      backgroundFill: colors.backgroundDark,
      scrollbarBackgroundFill: colors.scrollbarBackground,
      scrollbarHandleBarFill: colors.scrollbarHandle,
    } as Partial<ScrollbarLaneStyle>,

    timelineLaneStyle: {
      ...LANE_CONFIG,
      backgroundFill: colors.backgroundDarkest,
      rightBackgroundFill: colors.backgroundLight,
      descriptionTextFill: colors.text,
    } as Partial<TimelineLaneStyle>,

    scrubberLaneStyle: {
      ...SCRUBBER_LANE_CONFIG,
      backgroundFill: colors.backgroundDarkest,
      leftBackgroundFill: colors.backgroundDarkest,
      rightBackgroundFill: colors.backgroundMedium,
      tickFill: colors.text,
      timecodeFill: colors.text,
      descriptionTextFill: colors.text,
    } as Partial<ScrubberLaneStyle>,

    thumbnailLaneStyle: {
      ...LANE_CONFIG,
      ...THUMBNAIL_LANE_CONFIG,
      backgroundFill: colors.backgroundDarkest,
      rightBackgroundFill: colors.backgroundLight,
      descriptionTextFill: colors.text,
    } as Partial<ThumbnailTrackLaneStyle>,

    textTrackLaneStyle: {
      ...LANE_CONFIG,
      backgroundFill: colors.backgroundDarkest,
      rightBackgroundFill: colors.backgroundLight,
      descriptionTextFill: colors.text,
      paddingTop: 12,
      paddingBottom: 12,
    } as Partial<TextTrackLaneStyle>,

    markerLaneTextLabelStyle: {
      ...FONT_CONFIG,
      verticalAlign: "middle",
      fill: colors.text,
      align: "right",
      wrap: "char",
      offsetX: 0,
      textAreaStretch: true,
    } as Partial<TextLabelStyle>,
  };
}

export const THEME = {
  [Mode.Dark]: buildThemeConfig(Mode.Dark),
  [Mode.Light]: buildThemeConfig(Mode.Light),
};

export const MARKER_LIST_CONFIG = {
  markerListHTMLElementId: "marker-list-component",
  templateHTMLElementId: "row-template",
  headerHTMLElementId: "header-template",
  emptyHTMLElementId: "empty-template",
};

export const CHEVRON_DOWN_SVG_SOURCE = chevronDownSvg;
export const CHEVRON_RIGHT_SVG_SOURCE = chevronRightSvg;
export const CHATBOX_SVG_SOURCE = chatboxSvg;
export const CHATBOX_ACTIVE_SVG_SOURCE = chatboxActiveSvg;
export const SOUND_ACTIVE_BUTTON_SOURCE = soundActiveButton;
export const SOUND_INACTIVE_BUTTON_SOURCE = soundInactiveButton;

export const DROPDOWN_BUTTON_CONFIG: ImageButtonConfig = {
  src: CHEVRON_RIGHT_SVG_SOURCE,
  width: 24,
  height: 24,
  listening: true,
  style: {},
};

export const SUBTITLES_BUTTON_CONFIG: ImageButtonConfig = {
  src: CHATBOX_SVG_SOURCE,
  width: 24,
  height: 24,
  listening: true,
  style: {},
};

export const SOUND_BUTTON_CONFIG: ImageButtonConfig = {
  src: SOUND_INACTIVE_BUTTON_SOURCE,
  width: 14,
  height: 20,
  listening: true,
  style: {},
};

export const ROW_TEMPLATE_HTML = `
  <style>
    .flex-table {
      display: flex;
      flex-direction: column;
    }

    .flex-row {
      display: flex;
      flex-direction: row;
      cursor: pointer;
      border: 1px solid #655372;
      background-color: #6825991A;
      background-opacity: 0.1;
    }

    .flex-row.bordered {
      border-left: 1px solid #655372;
      border-right: 1px solid #655372;
    }

    .flex-row.bordered:last-child {
      border-left: 1px solid #655372;
      border-right: 1px solid #655372;
      border-bottom: 0px
    }

    .active.flex-row {
      background-color: rgba(0, 0, 0, 0.2);
    }

    .flex-cell {
      height: 65px;
      line-height: 60px;
      overflow: hidden;
      text-overflow: ellipsis;
      user-select: none;
    }

    .active {
      background-color: #00A3E94D
    }

    .remove-cell {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      margin-right: 1em;
    }

    .header-cell {
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .timestamp-container {
      display: flex;
      flex-direction: column;
      flex-grow: 1
    }

    .label-container {
      display: flex;
      flex-direction: column;
      width: 70px;
      padding-left: 1em;
    }

    .timestamp-container div {
      height: 30px;
      line-height: 30px;
      text-align: left;
    }
    .label-container div {
      height: 30px;
      line-height: 30px;
      text-align: left;
    }
    .timestamp {
      height: 30px;
    }

    .drag-ghost {
      background-color: #6825991A;
      color: transparent;
      opacity: 1;
      border-top: 1px solid #655372 !important;
      border-left: 1px solid #655372 !important;
      border-right: 1px solid #655372 !important;
      border-bottom: none;
    }

    .drag-item {
      border-top: 1px solid #655372;
      border-bottom: 1px solid #655372 !important;
    }
  </style>

  <div class="flex-row bordered">
    <div class="flex-cell">
      <span slot="color" class="drag-handle" style="display:inline-block; height:65px; width:10px"></span>
    </div>
    <div class="flex-cell drag-handle" style="width:100px;height:65px">
      <img slot="thumbnail" height="65px">
    </div>
    <div class="flex-cell label-container">
      <div>IN</div>
      <div>OUT</div>
    </div>

    <div class="flex-cell timestamp-container">
      <div class="timestamp" slot="start"></div>
      <div class="timestamp" slot="end"></div>
    </div>
    <div class="flex-cell remove-cell">
      <span slot="remove"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.5268 2.75758L9.28485 6.99993L13.5268 11.2421C14.1577 11.8733 14.1577
12.8958 13.5268 13.527C13.2115 13.8422 12.7982 14 12.385 14C11.9712 14 11.5579 13.8425 11.2428 13.527L7.00001 9.28433L2.7575 13.5269C2.44228 13.8422 2.02891 13.9999 1.61542 13.9999C1.20205 13.9999 0.788965
13.8424 0.473464 13.5269C-0.1575 12.896 -0.1575 11.8735 0.473464 11.242L4.71525 6.99989L0.473222 2.75758C-0.157741 2.12662 -0.157741 1.10391 0.473222 0.472945C1.10407 -0.157536 2.12617 -0.157536 2.75725
0.472945L6.99997 4.7153L11.2424 0.472945C11.8736 -0.157536 12.8958 -0.157536 13.5265 0.472945C14.1577 1.10391 14.1577 2.12662 13.5268 2.75758Z" fill="currentColor"/></svg></span>
    </div>
  </div>
`;

export const EMPTY_TEMPLATE_HTML = `
  <style>
    .flex-table {
      display: flex;
      flex-direction: column;
    }

    .flex-row {
      display: flex;
      flex-direction: row;
      cursor: pointer;
      border: 1px solid #655372;
      background-color: #6825991A;
      backgroun-opacity: 0.1;
    }

    .flex-row.bordered {
      border-left: 1px solid #655372;
      border-right: 1px solid #655372;
    }

    .active.flex-row {
      background-color: rgba(0, 0, 0, 0.2);
    }

    .flex-cell {
      height: 65px;
      line-height: 60px;
      overflow: hidden;
      text-overflow: ellipsis;
      user-select: none;
      padding-left: 1em;
    }


  </style>

  <div class="flex-row bordered">
    <div class="flex-cell">
      <span>No markers defined</span>
    </div>
  </div>
`;

export const HEADER_TEMPLATE_HTML = `<div></div>`;
