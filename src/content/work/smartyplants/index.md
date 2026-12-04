---
title: SmartyPlants
discipline: Firmware and electronics
summary: SmartyPlants makes a Wi-Fi connected sensor that tells you what your houseplants need, tracking soil moisture, salinity, light, temperature and humidity through a companion app. As seen on BBC's Dragons' Den. base60 supported the product before, during and after launch, building ways to test and optimise battery life, hardening the product against real-world failures in the field and calibrating its sensors against a variety of soils.
lede: A smart plant sensor, supported from pre-launch through to life in customers' homes. base60 worked on battery-life optimisation, field reliability and sensor calibration.
tags: [Low-power firmware, IoT, Sensor calibration]
services:
  - Embedded firmware development
  - Low-power optimisation
  - Field testing and reliability
  - Sensor characterisation and calibration
  - Production test definition
client: SmartyPlants
clientUrl: https://www.smartyplants.co.uk/
cover: ./packaging.jpg
coverAlt: A SmartyPlants sensor in its packaging, with setup instructions inside the lid
gallery:
  - src: ./in-plant.jpg
    alt: A SmartyPlants sensor in a potted plant, with an "As seen on BBC Dragons' Den" badge
    caption: SmartyPlants, as seen on BBC's Dragons' Den
videos:
  - src: /media/smartyplants/soil-samples.mp4
    poster: /media/smartyplants/soil-samples.jpg
    alt: Water being measured and mixed into a bowl of soil on a scale
    caption: Preparing soil samples for calibration
order: 3
---

## Brief

SmartyPlants gives houseplants visibility. A small sensor sits in the pot, measuring soil moisture, salinity, light, temperature and humidity, and sends readings over Wi-Fi to an app that tells the owner what the plant needs. The founder, Ben Beavers, has since appeared on BBC's Dragons' Den.

SmartyPlants initially came to us for two things: making sure the sensor runs long enough between charges, and making sure its readings can be trusted. base60 worked with SmartyPlants across pre-launch, launch and post-launch, on the firmware and electronics behind both.

## Optimising battery life

The battery life of the product had to be right before launch. We set up reliable, repeatable ways to measure power consumption, isolating individual sensors and functions to see exactly where energy was going.

That gave the team a fast loop to test, iterate and optimise: every firmware change could be measured and its effect on battery life understood before devices reached customers.

## Connectivity that copes with real homes

Home Wi-Fi drops, changes and moves between bands. The firmware handles setup through a simple browser-based provisioning page, reconnects gracefully, and buffers readings while offline so no data is lost, uploading them in order once the connection returns.

## Hardening updates for the field

The SmartyPlants team built the over-the-air update system so that devices can be updated reliably once they're in users' homes. base60 supported the team with robust testing against the edge and corner cases devices meet in real homes.

We simulated the scenarios most likely to leave a device unrecoverable, such as Wi-Fi dropping mid-update, and monitored devices closely to confirm they came back safely. Protective measures were tested the same way, deliberately locking up the firmware and confirming the device recovers on its own.

## Calibrating the sensors

We ran scientific calibration experiments across a variety of soils, and did the same for salinity and light, so every reading in the app rests on measured data.

We then designed a data-processing approach that keeps the device power-efficient while making readings simple and meaningful for the user.

## Launch and beyond

Work continued through launch and after, as devices reached customers: monitoring them in the field, working through how the electronics affect app updates, and defining end-of-line tests so every unit is checked before it leaves production.
