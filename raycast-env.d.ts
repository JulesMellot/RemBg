/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Output Suffix - Suffix added to the output filename (e.g. photo.png → photo_nobg.png) */
  "outputSuffix": string,
  /** Copy Result to Clipboard - Automatically copy the result to the clipboard after processing */
  "copyToClipboard": boolean,
  /** Processing Mode - Choose between best quality and faster processing */
  "processingMode": "quality" | "speed"
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `remove-background` command */
  export type RemoveBackground = ExtensionPreferences & {}
  /** Preferences accessible in the `remove-background-clipboard` command */
  export type RemoveBackgroundClipboard = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `remove-background` command */
  export type RemoveBackground = {}
  /** Arguments passed to the `remove-background-clipboard` command */
  export type RemoveBackgroundClipboard = {}
}

