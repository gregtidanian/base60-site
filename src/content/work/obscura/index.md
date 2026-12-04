---
title: Obscura
discipline: Electronics, firmware and prototyping
summary: Obscura is an AI camera for children, developed by industrial designer Emre Kayganacı with Creative Intelligence Company, that turns a day of photos, sounds and movement into a bedtime story. base60 worked alongside Emre to shrink an existing proof-of-concept into a compact, hand-assembled prototype, harden its firmware so it boots straight into a reliable capture loop, and set up a way to retrieve what each device captured. The result was a batch of five test-ready units for pilot testing, and a clear scope for the custom PCB phase that follows.
lede: An AI camera that turns a child's day into a bedtime story. base60 sized down the original prototype, matured its firmware and delivered a small run of test-ready units ahead of a custom PCB phase.
tags: [Prototyping, Firmware, Design integration]
services:
  - Prototyping and small-batch assembly
  - Embedded firmware development
  - Hardware bring-up and test
  - Electronics and industrial design integration
  - Custom PCB scoping
client: Creative Intelligence Company
clientUrl: https://www.emrekayganaci.com/work/obscura
year: '2026'
cover: ./cover.jpg
coverAlt: Obscura, a grey camera with green lenses and red, green and yellow buttons
gallery:
  - src: ./breadboard.jpg
    alt: Early Obscura prototype with sensor boards spread across a cutting mat on flying wires
    caption: An early build, with every sensor on flying wires
  - src: ./compact-build.jpg
    alt: Hand-wired compact electronics fitted inside a 3D-printed enclosure
    caption: The compact hand-wired build in its enclosure
  - src: ./sketches.jpg
    alt: Pencil sketches of the camera layout on tracing paper
    caption: Working out where the electronics could sit
videos:
  - src: /media/obscura/prototype-running.mp4
    poster: /media/obscura/prototype-running.jpg
    alt: An assembled Obscura prototype on a desk, its status light blinking
    caption: A compact unit running its capture loop
order: 1
---

## Brief

Obscura is a speculative camera developed by industrial designer Emre Kayganacı with Creative Intelligence Company. Children capture photos, short sound recordings and bursts of movement through the day; at bedtime the device weaves them, along with the light and weather around each moment, into a personalised story.

Emre came to base60 with a working proof-of-concept that showed the idea but was too large and too fragile to put in children's hands. The goal was to reach a mature, compact prototype that could survive real pilot testing, so that the eventual custom PCB would be designed around proven behaviour rather than assumptions.

## Sizing down the prototype

Rather than jumping straight to a custom board, we built physical prototypes to find out how small Obscura could realistically get. We moved the electronics onto a smaller development board with a compact hand-wired carrier board, and mapped every connection in a scripted netlist and wiring schematic so each unit could be rebuilt identically.

The compact build carries a camera, a microphone, light, climate and motion sensors, a rotary encoder and capture button, a status LED, a buzzer, a vibration motor and a rechargeable battery. We deliberately fitted more sensors than the final product is likely to need, so testing could show which ones children's captures actually benefit from. Assembling these by hand gave Emre real parts to hold and measure, turning the size budget from a guess into numbers the enclosure could be designed around.

## Firmware for testing

A prototype used in testing has to behave like a product: switch it on and it works, with no laptop attached. We reworked the firmware so each unit boots straight into its capture loop as a system service, restarts itself on failure, and runs fully offline. Photo, audio and motion capture never depend on Wi-Fi; only story generation does.

We then tested the system thoroughly and refined the firmware to optimise the experience for children, making sure boot times, audio and haptic feedback all added up to a device that's fun to use.

## Remote access to captures

To learn from testing, the team needs to see what children actually captured. Every capture session is saved as a timestamped folder of photos, audio and story text, with a manifest recording each capture and the conditions around it. We set up a system so these files can be retrieved remotely from each device, without opening the enclosure or pulling an SD card.

## Integrating electronics and design

Working closely with Obscura co-founder and industrial designer Emre, we iterated on where the camera, microphone, controls and battery could sit within his industrial design, and where the design needed to flex for the electronics. Physical builds came first and software followed: features like a speaker amplifier were wired and tested on the bench, then deliberately held back until their place in the product was clear.

## Small assembly run

We assembled a batch of five units, each brought up, tested and tracked individually. A per-board status record captured configuration settings, wiring differences and features that version control can't see.

The units were then put through field-simulation tests (cold power cycles with no connection attached) to behave as they would once sent out for pilot testing.

## Scoping the next phase

The prototype phase gave Obscura a clear brief for its custom PCB. We scoped the next phase around what testing showed: which sensors earned their place, and what else the product needs, including camera, microphone, motion sensing, audio playback for story narration, power consumption and battery monitoring, and connectivity. Decisions that were still open, like whether the device speaks its stories aloud, were turned into explicit choices for Emre rather than left to surface late.
