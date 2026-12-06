/**
 * Every customisable value for the site lives here. To change the wedding's
 * details, edit this file and nothing else — components read from it and
 * never hard-code a name, date, or line of copy.
 */
import type {
  Frame,
  Leaf,
  Paper,
  Theme,
  WatermarkPosition,
} from "../lib/settings";
import type { ImageMetadata } from "astro";
import heroPhoto from "../assets/hero/wall5.jpg";

/** A calendar date as `YYYY-MM-DD`. */
export type IsoDate = `${number}-${number}-${number}`;

/**
 * Which part of the photograph to keep when a narrow screen crops it.
 * The couple in the current photograph stand at the horizontal centre.
 */
export type HeroFocus = "center" | "left" | "right";

/**
 * Where the names sit on the photograph. Choose the region where the picture
 * is already dark and quiet, so the type reads without darkening the photo.
 */
export type HeroTextPlacement = "lower" | "center";

/** Words on the camera rail. Sentence case, active voice (DESIGN.md, Words). */
export interface CameraCopy {
  label: string;
  /** In the rail while no spread's "+" is pressed. */
  noDestination: string;
  /** Above the live picture: stops aiming the camera at that spread. */
  cancelAim: string;
  cancelAimFor: string;
  show: string;
  hide: string;
  mode: string;
  photo: string;
  video: string;
  takePhoto: string;
  /** "Take photo in" + "3 seconds" */
  takePhotoIn: string;
  cancelTimer: string;
  /** Announced when the countdown starts: "Photo in" + "3 seconds". */
  photoIn: string;
  timer: string;
  /** "3 s" on the timer choice. */
  secondsShort: string;
  seconds: string;
  startRecording: string;
  stopRecording: string;
  destination: string;
  /** "3 waiting to save" */
  waiting: string;
  /** "1.2 of 10 GB used" */
  gaugeOf: string;
  gaugeUnit: string;
  storageWarning: string;
  cameraRefused: string;
  cameraUnavailable: string;
}

/** Words for a capture's journey to storage (DESIGN.md, Status). */
export interface SaveCopy {
  saving: string;
  saved: string;
  notSavedPhoto: string;
  notSavedVideo: string;
  signInAgain: string;
  remove: string;
  confirmRemove: string;
}

/** Words around the writing page and its tools. */
export interface PageCopy {
  /** "Writing page, Spread 3" — prefix for the canvas's text alternative. */
  label: string;
  /** "Write on this page, Spread 3" — a page the writer can tap to open. */
  write: string;
  strokes: string;
  stroke: string;
  hint: string;
  tools: string;
  pen: string;
  pencil: string;
  eraser: string;
  inks: string;
  inkBlueBlack: string;
  inkSepia: string;
  inkOxblood: string;
  undo: string;
  redo: string;
  clear: string;
  /** Clear asks first, the way Delete does. */
  clearQuestion: string;
  clearDetail: string;
  clearYes: string;
  /** Closes the page without saving; asks first when there are unsaved strokes. */
  cancel: string;
  discardQuestion: string;
  discardDetail: string;
  discardYes: string;
  no: string;
  save: string;
  saved: string;
  loading: string;
  unavailable: string;
  notSaved: string;
}

/** Words in the full-size viewer on the public album. */
/** Settings: the album's look, chosen on a signed-in iPad (src/lib/settings.ts). */
export interface SettingsCopy {
  open: string;
  title: string;
  intro: string;
  leaf: { legend: string; options: Record<Leaf, string> };
  frame: { legend: string; options: Record<Frame, string> };
  paper: { legend: string; options: Record<Paper, string> };
  theme: { legend: string; options: Record<Theme, string> };
  watermark: {
    legend: string;
    text: string;
    hint: string;
    /** "12 of 24" */
    of: string;
    place: string;
    options: Record<WatermarkPosition, string>;
  };
  save: string;
  saving: string;
  cancel: string;
  failed: string;
}

/** Deleting a photo or video from a spread (writer iPads). */
export interface RemoveCopy {
  /** The word on the button, top right of each photo or video. */
  label: string;
  /**
   * What goes, added after the visible word for assistive technology:
   * "Delete (1), this photo". The name always starts with the visible label
   * (WCAG 2.5.3), so a voice-control user can say what they see.
   */
  buttonPhoto: string;
  buttonVideo: string;
  questionPhoto: string;
  questionVideo: string;
  detail: string;
  yes: string;
  no: string;
  failed: string;
}

export interface ViewerCopy {
  /** The expand icon at a print's bottom right: "View full screen, Spread 3, 2 items". */
  expand: string;
  close: string;
}

/** Which camera the iPads use. "user" faces the guests, as a guest book is filmed. */
export interface CaptureConfig {
  facing: "user" | "environment";
  /** A spread holds at most this many photos and videos together (owner request). */
  maxPerSpread: number;
  /**
   * The self-timer choices for photos, in seconds; the first is the default.
   * A photo is always taken on a timer, so guests have time to pose.
   */
  photoTimers: readonly [number, number];
}

/** Words on the writer's sign-in. DESIGN.md: "Enter the PIN", not "Login to continue". */
export interface SignInCopy {
  label: string;
  submit: string;
  submitting: string;
  wrongPassphrase: string;
  unreachable: string;
  notConfigured: string;
  /**
   * The secret is a PIN: the iPad shows its number pad. Set false if the
   * owner goes back to a long passphrase (scripts/hash-passphrase.mjs takes both).
   */
  numeric: boolean;
}

/**
 * Words the album uses, mostly for assistive technology. Labels are joined
 * into phrases like "Spread 3, 2 items" and "Show item 2 of 3".
 */
export interface AlbumCopy {
  emptyAlbum: string;
  spread: string;
  newSpread: string;
  emptyMount: string;
  item: string;
  items: string;
  showItem: string;
  of: string;
  /** "Add a photo or video to Spread 3" — the "+" beneath a mount. */
  addTo: string;
  /** What a tap on a video in its mount will do, for its accessible name. */
  playback: { play: string; pause: string };
  remove: RemoveCopy;
  settings: SettingsCopy;
  video: string;
  seconds: string;
  blankPage: string;
  loading: string;
  loadFailed: string;
  photoAlt: string;
  videoAlt: string;
  handwrittenPage: string;
  camera: CameraCopy;
  save: SaveCopy;
  page: PageCopy;
  viewer: ViewerCopy;
  signIn: SignInCopy;
}

export interface SiteConfig {
  /** BCP 47 language tag for `<html lang>`. */
  lang: string;
  /** The browser tab and share-preview title. */
  title: string;
  /** One sentence for search results and share previews. */
  description: string;

  couple: {
    /** Both names, in the order they are set on the cover. */
    names: readonly [string, string];
    /** What sits between the names on the cover, e.g. "&" or "and". */
    joiner: string;
  };

  date: {
    /** Machine-readable date, used for `<time datetime>`. */
    iso: IsoDate;
    /** Exactly as it should be set under the names, in the owner's chosen format. */
    display: string;
  };

  hero: {
    /**
     * The photograph, imported so astro:assets can generate every size at
     * build time. Prepare a new one with `node scripts/prepare-hero.mjs`.
     */
    image: ImageMetadata;
    /** Describes the photograph for people who cannot see it. */
    alt: string;
    focus: HeroFocus;
    textPlacement: HeroTextPlacement;
    /** The quiet line under the date, saying what this is. Sentence case. */
    subtitle: string;
    /**
     * The accessible name of the cue beneath it, which links to the album.
     * The cue itself is drawn as a chevron, so these words are only read
     * aloud — they are never set on the photograph.
     */
    scrollCue: string;
  };

  /** The guest book's single line of introduction. DESIGN.md allows one, never two. */
  intro: string;

  album: AlbumCopy;

  /** Labels for the two writer devices, used in their page titles. */
  devices: { ipad1: string; ipad2: string };

  capture: CaptureConfig;
}

const names = ["Rama", "Assela"] as const;
const joiner = "&";
const dateDisplay = "19 December 2026";

export const site = {
  lang: "en",
  title: `${names[0]} ${joiner} ${names[1]}`,
  description: `The guest book from ${names[0]} and ${names[1]}'s wedding, ${dateDisplay}.`,

  couple: {
    names,
    joiner,
  },

  date: {
    iso: "2026-12-19",
    display: dateDisplay,
  },

  hero: {
    image: heroPhoto,
    alt: `${names[0]} and ${names[1]} holding hands on a lawn by the sea, framed by tall trees.`,
    focus: "center",
    textPlacement: "lower",
    subtitle: "Wedding guest book",
    scrollCue: "See the album",
  },

  intro: "Every page here was written by hand on the day.",

  album: {
    emptyAlbum: "Nothing here yet.",
    spread: "Spread",
    newSpread: "New spread",
    emptyMount: "empty",
    item: "item",
    items: "items",
    showItem: "Show item",
    of: "of",
    addTo: "Add a photo or video to",
    playback: { play: "Play", pause: "Pause" },
    settings: {
      open: "Settings",
      title: "Settings",
      intro: "These change the whole album: both iPads and the album online.",
      leaf: {
        legend: "Album colour",
        options: {
          midnight: "Midnight",
          charcoal: "Charcoal",
          forest: "Forest",
          wine: "Wine",
          walnut: "Walnut",
          navy: "Navy",
        },
      },
      frame: {
        legend: "Photo frame",
        options: {
          corners: "Photo corners",
          plain: "White border",
          polaroid: "Instant print",
          borderless: "No border",
        },
      },
      paper: {
        legend: "Writing paper",
        options: {
          ruled: "Ruled",
          plain: "Plain",
          white: "White",
          dotted: "Dotted",
        },
      },
      theme: {
        legend: "Decoration",
        options: {
          none: "None",
          botanical: "Botanical",
          confetti: "Confetti",
          starlight: "Starlight",
        },
      },
      watermark: {
        legend: "Watermark",
        text: "Text on every page",
        hint: "Your initials or names, up to 24 characters. Leave it empty for none.",
        of: "of",
        place: "Where on the page",
        options: {
          "top-start": "Top left",
          top: "Top",
          "top-end": "Top right",
          center: "Middle",
          "bottom-start": "Bottom left",
          bottom: "Bottom",
          "bottom-end": "Bottom right",
        },
      },
      save: "Save",
      saving: "Saving…",
      cancel: "Cancel",
      failed: "The settings didn't save. Check the wifi and try again.",
    },
    remove: {
      label: "Delete (1)",
      buttonPhoto: "this photo",
      buttonVideo: "this video",
      questionPhoto: "Delete this photo?",
      questionVideo: "Delete this video?",
      detail:
        "It leaves the album on both iPads and online. If it was a mistake, it can still be brought back.",
      yes: "Yes, delete",
      no: "No",
      failed: "That didn't delete. Check the wifi and try again.",
    },
    video: "Video",
    seconds: "seconds",
    blankPage: "Blank page",
    loading: "Opening the album…",
    loadFailed: "The album didn't load. Reload the page to try again.",
    photoAlt: "A photo from the guest book",
    videoAlt: "A video from the guest book",
    handwrittenPage: "A handwritten page",
    camera: {
      label: "Camera",
      noDestination: "Tap + on a spread",
      cancelAim: "Cancel",
      cancelAimFor: "Cancel, turn the camera away from",
      show: "Show camera",
      hide: "Hide camera",
      mode: "Capture mode",
      photo: "Photo",
      video: "Video",
      takePhoto: "Take photo",
      takePhotoIn: "Take photo in",
      cancelTimer: "Cancel timer",
      photoIn: "Photo in",
      timer: "Timer",
      secondsShort: "s",
      seconds: "seconds",
      startRecording: "Start recording",
      stopRecording: "Stop recording",
      destination: "Saves to",
      waiting: "waiting to save",
      gaugeOf: "of",
      gaugeUnit: "GB used",
      storageWarning: "Uploads are piling up on this iPad. Check the wifi.",
      cameraRefused:
        "The camera is blocked. Allow it in Settings → Safari → Camera; until then the shutter opens the iPad camera.",
      cameraUnavailable:
        "The live camera is not available here; the shutter opens the iPad camera.",
    },
    save: {
      saving: "Saving…",
      saved: "Saved",
      notSavedPhoto: "That photo didn't save. Tap to try again.",
      notSavedVideo: "That video didn't save. Tap to try again.",
      signInAgain: "Sign in again to finish saving.",
      remove: "Remove",
      confirmRemove:
        "Remove this from the iPad? It was never saved and cannot be recovered.",
    },
    page: {
      label: "Writing page",
      write: "Write on this page",
      strokes: "strokes",
      stroke: "stroke",
      hint: "Write with Apple Pencil or a finger.",
      tools: "Writing tools",
      pen: "Pen",
      pencil: "Pencil",
      eraser: "Eraser",
      inks: "Ink",
      inkBlueBlack: "Blue-black ink",
      inkSepia: "Sepia ink",
      inkOxblood: "Oxblood ink",
      undo: "Undo",
      redo: "Redo",
      clear: "Clear",
      clearQuestion: "Clear the page?",
      clearDetail:
        "Everything on the page goes. Anything already saved stays safe in the album.",
      clearYes: "Yes, clear",
      cancel: "Cancel",
      discardQuestion: "Leave without saving?",
      discardDetail:
        "What you wrote since the last save will go. Anything already saved stays safe in the album.",
      discardYes: "Yes, leave",
      no: "No",
      save: "Save",
      saved: "Saved",
      loading: "Opening the page…",
      unavailable:
        "This page's saved writing could not be loaded, so it cannot be added to right now. Check the wifi and select it again.",
      notSaved: "That page didn't save. Tap to try again.",
    },
    viewer: {
      expand: "View full screen",
      close: "Close",
    },
    signIn: {
      label: "Enter the PIN",
      submit: "Sign in",
      submitting: "Signing in…",
      wrongPassphrase: "That PIN didn't match. Check it and try again.",
      unreachable:
        "The guest book couldn't be reached. Check the wifi and try again.",
      notConfigured:
        "Signing in isn't set up yet. The owner needs to finish the Cloudflare setup.",
      numeric: true,
    },
  },

  devices: { ipad1: "iPad 1", ipad2: "iPad 2" },

  capture: { facing: "user", maxPerSpread: 6, photoTimers: [3, 5] },
} as const satisfies SiteConfig;
