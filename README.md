# Hossam Mamdouh Portfolio Website

**Live Preview:** [https://hossam-mamdouh.github.io/](https://hossam-mamdouh.github.io/)

Personal portfolio website for Hossam Mamdouh — Embedded Systems Engineer, IoT Developer, PCB Designer, and smart-agriculture systems builder based in Cairo, Egypt. Built with plain HTML, CSS, and JavaScript; no frameworks or build tools required.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Home page — hero section, skills summary, and key metrics |
| `about.html` | Profile, background, education, and toolchain overview |
| `services.html` | Service offerings: Firmware Development, PCB Design, IoT Development, Circuit Design & Simulation |
| `portfolio.html` | Project gallery — smart agriculture, embedded, IoT, robotics, and PCB projects |
| `contact.html` | Contact links and freelance platform profiles |

## Project Highlights

### Smart Agriculture and Controlled-Environment Farming

- Statement Piece — Fully automated agricultural unit for fresh, harvest-ready crops, with integrated growing, environmental monitoring, nutrient control, and touchscreen operation
- Compact Harvest V3 — Vertical farming system with environmental sensing, pH/EC monitoring and control, irrigation, nutrient dosing, grow-light scheduling, and climate management
- Harvest Box V3 — Automated vertical farming cabinet with environmental monitoring, irrigation, nutrient dosing, pH/EC control, lighting, and climate management
- Harvest Box V2 — Enclosed vertical farming system for automated crop care, including irrigation, nutrient dosing, pH/EC control, and environmental management
- Compact Harvest V2 — Compact controlled-environment farming system combining LED lighting, nutrient management, pH/EC monitoring, and environmental control
- **Compact Harvest V1** — Enclosed vertical farming system integrating LED grow lighting, irrigation, water and nutrient management, and environmental control
- **Fertigation System for Greenhouses** — ESP32-based fertigation controller with industrial pH/EC monitoring over RS-485 Modbus RTU, four-channel nutrient dosing, irrigation and mixing pump control, e-paper HMI, cloud connectivity, and OTA updates
- **ClimateSync** — Industrial IoT climate-monitoring system measuring temperature, relative humidity, CO₂, atmospheric pressure, and light intensity, with RS-485 Modbus RTU connectivity
- **Climate Control** — ESP32-based greenhouse automation integrating ClimateSync and weather-station data, VFD-controlled ventilation, evaporative cooling, grow-light control, isolated AC switching, TFT interface, and remote monitoring
- Bloom Line — Space-efficient indoor farming installation for continuous plant growth

### Embedded Systems, IoT, and PCB Design

- STM32-based Industrial Motor Controller — STM32G474RET6 motor-control board with servo encoder feedback, two DC motor channels, limit switches, relay outputs, isolated RS-485, USB-C, and SWD
- ESP32-based Industrial IoT Controller — Industrial monitoring and control PCB with isolated inputs and relay outputs, analog interfaces, Wi-Fi, and RS-485
- Water Level Monitoring and Control PCB (ESP32)
- IoT-Based ECG Monitoring System (ESP32 + AD8232)
- Medication Monitoring System / Smart Pill Box (Arduino Uno WiFi)
- Hand Gesture Controlled Car (Arduino Pro Mini + RF)
- Automated Solar Panel Cleaner System (Arduino Uno + IR)
- Smart Irrigation System
- Automated Garage System (Arduino Mega)
- MicroSD Audio Board
- Arduino Uno with ESP-12E WiFi Integration
- Stepper Motor Conveyor Arm
- Terminal Tedium — Audio Mixer and Effects Board
- 5V to 12V Voltage Booster, LiPo Battery Charger, DS3231 RTC Module (custom PCBs)
- ESP32 Temperature Controller

The smart-agriculture projects span greenhouse climate monitoring and control, precision fertigation, and compact vertical-farming systems. They combine embedded control, environmental sensing, pH/EC monitoring, nutrient and irrigation management, grow lighting, climate automation, industrial communication, local operator interfaces, and cloud connectivity as appropriate to each system.

## Tech Stack

- **Languages:** HTML5, CSS3, vanilla JavaScript (ES6+)
- **Fonts:** Space Grotesk, Manrope (Google Fonts)
- **Microcontrollers covered:** AVR, PIC, 8051, STM32 / ARM Cortex-M, MSP430, ESP32, Arduino
- **PCB tools covered:** Altium Designer, KiCad, EasyEDA, Eagle

## File Structure

```
index.html
about.html
services.html
portfolio.html
contact.html
styles.css        # Shared design system and responsive layout
script.js         # Mobile nav toggle and IntersectionObserver scroll-reveal
favicon.svg       # SVG site icon
images/           # Project and service images
```

## Run

Open `index.html` in any modern browser to start from the home page. No build step or server required.
