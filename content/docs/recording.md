---
title: "Recording"
seoTitle: "Record your screen on Linux as GIF or MP4"
description: "Record a region, screen, or window as a GIF or MP4/WebM video, with audio, instant replay, and trimming."
order: 5
group: "Capturing & editing"
---

Recording uses the same region, full-screen and window selection as screenshots, but has its own requirements and hotkeys.

## Formats

- **GIF**: encoded with a two-pass palette. The first pass builds an optimized color palette from the frames, the second encodes against it.
- **MP4 / WebM**: video with optional **system audio** and **microphone** tracks, both off by default. It can instead record a **single application**, alone or mixed with the microphone.

An optional countdown delays the start.

## How recording works

The **ScreenCast portal** provides the stream, **PipeWire** carries it, and **ffmpeg** encodes the frames to GIF, MP4 or WebM. Encoding is software by default. The recording settings offer VAAPI / NVENC hardware encoding. Instant replay encodes on the graphics card when the MP4 encoder is set to Automatic.

Settings > Recording > Watermark stamps every recording, GIF and clip with your own text or logo.

## What you can record

- a **region** you select
- the **full screen**
- a single **window**

Recording a single window is not available in an X11 session, because the window picker comes from the portal.

On Plasma, press `W` in the region selector to select the active window. Unisic asks KWin where that window is and selects exactly its rectangle. Nudge, resize or confirm it, for a recording, a screenshot or a text read.

It selects the area, not the window, so the frame stays where it started. Move the window afterwards and it leaves the shot. Anything pulled over that area (a menu, a dialog) is recorded too. This needs KWin, because no other compositor tells an application where another window is. Elsewhere the `W` hint does not appear.

## Instant replay

Instant replay records into a rolling buffer instead of a file. Press **Save clip** (or `Meta+Shift+I`) to write out the last 30 seconds. The buffer keeps up to 60 minutes and drops the oldest part as it goes. A second hotkey, unset by default, turns instant replay on and off.

The **Clips** page in the main window starts, stops and saves instant replay, lists your clips and session recordings, and holds the clip options. More of them are in **Settings > Clips**:

- **Start automatically**: with Unisic, or only while a game runs (Steam, GameMode, Proton games from Heroic, Lutris and Bottles, cloud gaming apps such as GeForce NOW).
- **What to record**: the whole screen or the game window (KDE Plasma, Windows).
- **What clips include**: system audio and microphone switches of their own, with volume sliders.
- **Keep the whole session**: stopping instant replay saves everything it recorded, up to 4 hours, as one session recording.
- **Clips folder**, **Upload clips right away**, an on-screen indicator in four styles and an optional recording dot in a screen corner.

Clips and sessions are named after the game being played.

## Trimming a recording

The trim window cuts a finished recording: the start and end, or parts in the middle. It also crops to 9:16, 1:1 or 16:9 and scales to 1080p, 720p or 480p. It does not open on its own: open it from the History page, the notification card a recording pops up, or the Edit page.

Trim window keys:

- `Space` or `K`: play and pause
- `J` / `L`: jump 10 seconds back or forward
- `Left` / `Right`: jump 5 seconds back or forward
- `,` / `.`: step one frame
- `<` / `>`: slower or faster preview (the saved clip keeps its real speed)
- `I` / `O`: mark the in and out points at the playhead
- `Home` / `End`: jump to the start or end of the selection
- `S`: split at the playhead, `Del`: remove or restore the part under it
- `R`: loop the selection
- `F`: open the frame on screen in the editor
- `Ctrl+Z` / `Ctrl+Shift+Z`: undo and redo
- `Ctrl+S`: save, `Ctrl+W`: close the window
- `?`: list every shortcut

Trimming always writes a new file next to the original.

## Stopping a recording

`Ctrl+Esc` is a fixed emergency stop: it always ends the current recording. Unlike the other recording shortcuts, it cannot be rebound.

## Requirements

Every Unisic package includes ffmpeg and the PipeWire command-line tools. On Wayland, recording uses the session's running PipeWire and ScreenCast portal services. On X11, it captures frames through XShm and uses the same packaged encoder. A source build without the PipeWire development library fails at configure time instead of disabling recording.

See [Installation](/docs/installation) for the full source-build package list.

## Hotkeys

| Action | Shortcut |
| --- | --- |
| Record GIF (start/stop) | `Meta+Shift+G` |
| Record video (start/stop) | `Meta+Shift+R` |
| Save clip (starts instant replay when it is off) | `Meta+Shift+I` |
| Stop recording (fixed) | `Ctrl+Esc` |

Start a GIF recording from the command line:

```sh
unisic --gif
```

See [Hotkeys](/docs/hotkeys) for all shortcuts and how to rebind them, and [Configuration](/docs/configuration) for output formats and file locations.
