---
title: The Tyre Collective
discipline: Electronics and PCB design
summary: The Tyre Collective is a London clean-tech start-up whose vehicle-mounted device captures tyre wear particles at the source, using electrostatics and airflow. After working in-house as an electronics and firmware engineer, Greg returned as part of base60 to complete a dedicated power board for the device, splitting vehicle power out of a combined design into its own PCB with control for an experimental fan, then building and testing a small batch in-house.
lede: A dedicated power board for a vehicle-mounted tyre wear capture device. base60 moved vehicle power, and control for an experimental fan, onto its own PCB, then built and tested a small batch in-house.
tags: [PCB design, Power electronics, Automotive]
services:
  - PCB design and layout
  - Power electronics
  - System integration
  - Small-batch build and test
client: The Tyre Collective
clientUrl: https://thetyrecollective.com/
cover: ./cover.jpg
coverAlt: The Tyre Collective device mounted under a vehicle, labelled "I'm capturing tyre wear particles"
gallery:
  - src: ./power-board.jpg
    alt: The populated power board with its vehicle power connector, held in a hand
    caption: The new power board, populated
  - src: ./bench-test.jpg
    alt: The full system wired up on a workbench with a power supply and multimeter
    caption: Testing the full system on the bench
order: 2
---

## Brief

The Tyre Collective is tackling one of the least visible sources of vehicle pollution. Their device sits behind a vehicle's wheel and uses electrostatics and airflow to capture tyre wear particles before they reach the air and waterways.

The device's electronics span several interconnected boards: a control board, a high-voltage board, and the power circuitry that feeds them from the vehicle. Having worked on these systems in-house as an electronics and firmware engineer, Greg was brought back to finish a key piece of the next hardware revision: breaking the power circuitry out onto a board of its own.

## Splitting out the power board

The existing design held circuitry for more than one physical board within shared schematic sheets. We created a new, standalone power board project and moved the vehicle power input and inter-board connections across, without losing a single connection, footprint or piece of design intent.

The new board had to slot into the existing system unchanged from the outside. Power passes to the other boards through locking connectors, signals through ribbon cables, and CAN communication is carried through intact, so the control and high-voltage boards needed no rework to accept it.

## Controlling an experimental fan

The team wanted to experiment with adding a fan to the capture system, so the new board was designed to control one. A high-side switch lets the control electronics turn the fan on and off from a simple logic signal.

The circuit is fail-safe by design: if the control signal is low or disconnected, the fan stays off. Gate protection and a dedicated path for the fan's inductive kick-back protect the switching components from the transients a motor load produces on a vehicle supply.

## Integrating with the system

Greg worked closely with The Tyre Collective's CTO and the device's CAD assemblies to make sure the new board would integrate cleanly with the rest of the system, both mechanically and electrically.

## Build and test

We had a small batch of boards manufactured, then completed the remaining soldering in-house and tested the full system ourselves to confirm it worked as expected.
