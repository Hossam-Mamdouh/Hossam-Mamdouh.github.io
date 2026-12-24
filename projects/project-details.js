const slugify = (value) =>
    value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const projectData = {
  "fertigation-system-for-greenhouses" : {
    category : "Smart Agriculture · Fertigation Automation · Embedded Systems",
    scope :
        "An automated greenhouse fertigation system designed to maintain optimal nutrient concentrations and water quality through real-time pH/EC monitoring, precision nutrient dosing, and intelligent irrigation management. The ESP32-based platform integrates an industrial DIN-rail pH/EC sensor using RS-485 Modbus RTU, four independent 12 V peristaltic dosing pumps, 220 VAC irrigation and mixing pump control through SSRs and contactors, a 2.9-inch black/white/red e-paper display, a four-button interface, operator switches, status indicators, and 12 V, 5 V, and 3.3 V power distribution.",
    implementation :
        "Designed the ESP32-based control architecture, electronic schematic, PCB layout, and hardware integration. Developed embedded firmware for automated fertigation and pump control. Integrated industrial pH/EC sensing through RS-485 Modbus RTU and designed four independent MOSFET-driven dosing channels. Implemented optocoupler-isolated AC switching interfaces for irrigation and mixing pumps using SSRs and contactors. Integrated the e-paper HMI, four-button interface, individual ON/OFF/AUTO operator switches, and status indicators. Developed automatic and manual operating modes, configurable control parameters, cloud connectivity for remote monitoring and configuration, and OTA firmware updates for remote maintenance.",
    validation :
        "Successfully developed an integrated fertigation control design, combining precision pH/EC monitoring, four-channel nutrient dosing, and automated irrigation and mixing control in a centralized ESP32-based platform.",
    tools : [
      "ESP32", "RS-485 Modbus RTU", "Industrial pH/EC Sensor",
      "Peristaltic Pumps", "MOSFET Drivers", "SSR", "Contactors",
      "E-Paper Display", "PCB Design", "Cloud Connectivity", "OTA Updates"
    ],
  },
  "climatesync" : {
    category : "Industrial IoT · Climate Monitoring · Smart Agriculture",
    scope :
        "An industrial IoT climate-monitoring system designed for greenhouse and controlled-environment agriculture. ClimateSync provides comprehensive environmental monitoring through multiple integrated sensors, measuring temperature, relative humidity, CO₂ concentration, atmospheric pressure, and light intensity. It supports standalone operation or integration with the Climate Control System through an RS-485 Modbus RTU industrial communication interface.",
    implementation :
        "Developed the embedded environmental data acquisition and monitoring functionality, integrating five environmental sensing parameters into a unified monitoring system. Implemented sensor data processing and RS-485 Modbus RTU communication for reliable industrial connectivity. Designed the system to support standalone operation and integration with centralized control systems and Geneina's agricultural monitoring ecosystem. Contributed to system integration and functional validation, including the industrial sensor enclosure and environmental protection.",
    validation :
        "Delivered an integrated climate-monitoring solution capable of measuring five key environmental parameters and communicating through an industrial RS-485 Modbus RTU interface, supporting greenhouse monitoring and controlled-environment agriculture.",
    tools : [
      "Embedded Systems", "Environmental Sensors", "RS-485", "Modbus RTU",
      "Industrial IoT", "Climate Monitoring"
    ],
  },
  "climate-control" : {
    category : "Smart Agriculture · Greenhouse Automation · Industrial IoT",
    scope :
        "An ESP32-based greenhouse climate-control system designed to automate environmental management through intelligent ventilation, evaporative cooling, and grow-light control. It integrates ClimateSync and weather-station data acquisition, temperature, humidity, CO₂ and atmospheric-pressure monitoring, VFD-based extraction-fan control, RS-485 Modbus RTU communication, three isolated AC SSR outputs, a local TFT operator interface, and Wi-Fi connectivity for remote monitoring, configuration, backend integration and OTA support. Manual and automatic operating modes support flexible operation.",
    implementation :
        "The electronic control architecture is centered on an ESP32 embedded control unit. The hardware design includes the PCB schematic, power supply and peripheral interfaces; a MAX485-based RS-485 interface for Modbus RTU communication with the VFD; three optocoupler-isolated SSR output channels for AC load switching; and interfaces for the TFT display, status LEDs and operator switches. The control architecture coordinates extraction-fan speed through the VFD, evaporative-cooling pump operation and grow-light switching/scheduling. Firmware requirements include configurable climate setpoints, operating schedules, manual/automatic modes, fault handling, communication monitoring and safe fallback strategies, with Wi-Fi/backend integration and OTA firmware-update support.",
    validation :
        "The greenhouse climate-control system was successfully developed and integrated to provide automated ventilation, evaporative cooling and grow-light management. The integrated platform combines climate data acquisition, VFD communication, isolated AC load switching and a local TFT operator interface, with Wi-Fi-based remote monitoring and configuration support.",
    tools : [
      "ESP32", "ClimateSync", "Weather-station data",
      "Temperature/humidity/CO₂/pressure sensing", "MAX485",
      "RS-485 Modbus RTU", "VFD fan control", "AC SSR outputs", "TFT display",
      "Wi-Fi/backend integration", "OTA updates"
    ],
  },
  "compact-harvest-v1" : {
    category : "Vertical Farming · Smart Agriculture · Controlled Environment",
    scope :
        "A compact, enclosed vertical farming system designed for automated crop cultivation in controlled indoor environments. The system integrates vertical growing structures, LED grow lighting, irrigation, and environmental management within a modern, space-efficient cabinet, supporting healthy plant growth and year-round fresh produce.",
    implementation :
        "Integrated the vertical growing structure and automated cultivation system. Designed and integrated the LED grow-lighting system to support plant growth. Integrated irrigation and water-delivery modules for automated watering and implemented water and nutrient management functions. Integrated environmental monitoring and climate-control modules, coordinated the electrical hardware and control architecture, and contributed to hardware–software integration and overall system automation. Supported system integration and functional validation of the main farming modules.",
    validation :
        "Successfully integrated the main vertical farming modules into a compact, enclosed cultivation system. The solution provides controlled growing conditions through integrated lighting, irrigation, water and nutrient management, and environmental control, supporting healthy plant growth and year-round fresh produce production.",
    tools : [
      "Vertical Farming", "LED Grow Lighting", "Automated Irrigation",
      "Water & Nutrient Management", "Environmental Monitoring",
      "Climate Control", "Hardware–Software Integration"
    ],
  },
  "stm32-based-industrial-motor-controller" : {
    category : "Industrial Motor Control · Embedded Hardware · PCB",
    scope :
        "An open-hardware STM32 industrial motor-control board for coordinated servo/DC motor operation, encoder and limit sensing, isolated communication, relay outputs and protected 24 V power.",
    implementation :
        "The project uses an STM32G474RET6 controller and combines DRV8701/DRV8874 motor-driver stages, encoder and limit-switch interfaces, two 24 V relay channels, isolated RS-485 communication, USB-C access, SWD/BOOT0 programming and protected 24 V to 5 V/3.3 V power conversion.",
    validation :
        "All integrated modules and tests passed successfully. Validation covered STM32 startup and programming/debug access, USB-C and power rails, motor-driver operation, encoder/limit-switch inputs, relay switching and isolated RS-485 communication.",
    tools : [
      "STM32G474RET6", "DRV8701", "DRV8874", "Encoders", "Limit switches",
      "24 V relays", "RS-485", "USB-C", "SWD", "KiCad"
    ],
    repository :
        "https://github.com/Hossam-Mamdouh/Industrial_Motor_Controller",
  },
  "statement-piece" : {
    category : "Smart Agriculture · Touchscreen Control · Embedded Automation",
    scope :
        "A full-scale automated vertical-farming system designed to deliver fresh, harvest-ready crops through coordinated environmental, irrigation, lighting, nutrient, cloud, and operator-control functions.",
    implementation :
        "Statement Piece integrates a touchscreen operator interface with the growing system's automation modules. The main modules are environmental sensing and monitoring, grow-light scheduling and control, irrigation and water delivery control, nutrient-management and pH/EC monitoring, crop-environment control, cloud connectivity, and the central embedded controller that coordinates the system.",
    validation :
        "The integrated system modules operate successfully, supporting healthy plant growth, a good user experience through the touchscreen interface, and cloud connectivity.",
    tools : [
      "Touchscreen HMI", "Embedded control", "Environmental sensors",
      "Grow-light control", "Irrigation control", "Nutrient management",
      "pH/EC monitoring", "Cloud connectivity", "Automation"
    ],
  },
  "compact-harvest-v3" : {
    category : "Smart Agriculture · Compact Vertical Farming · IoT",
    scope :
        "Compact Harvest V3 is a compact vertical-farming unit that creates a controlled environment for automated crop cultivation. It combines environmental sensing and monitoring, precision water and irrigation management, nutrient dosing and pH/EC control, programmable grow-light operation, extraction and cooling for climate management, and a local control/display interface. Remote/cloud connectivity supports configuration, monitoring, and reporting of the system's operating status.",
    implementation :
        "Compact Harvest V3 combines an embedded control unit with internal and external environmental sensing, RS-485 pH/EC and water-quality sensing, scheduled lighting, irrigation control, nutrient dosing, circulation/mixing, extraction and cooling modules. The system uses 12 V pumps for irrigation, EC dosing, pH dosing, and mixing, plus MOSFET/relay outputs for dosing, lighting and irrigation and SSR-controlled extraction/cooling loads. A local 2.13-inch e-paper display provides on-unit status, while Wi-Fi/cloud/API connectivity supports remote configuration and system reporting.",
    validation :
        "Compact Harvest V3 was validated as an integrated operating system. Its sensing, irrigation, nutrient dosing, pH/EC management, grow-light control, climate-control modules, local status display, and cloud connectivity operate as expected together.",
    tools : [
      "ESP32", "Internal/external BME680", "RS-485 pH/EC sensor",
      "2.13-inch e-paper display", "12 V pumps", "Dosing control", "Irrigation",
      "Lighting control", "Extraction fan", "Cooling system", "Wi-Fi/cloud API"
    ],
  },
  "harvest-box-v3" : {
    category : "Smart Agriculture · Enclosed Vertical Farming · IoT",
    scope :
        "Harvest Box V3 is an enclosed automated vertical-farming cabinet designed to maintain stable growing conditions for consistent crop production in a compact installation. It integrates environmental monitoring, water and irrigation management, nutrient dosing and pH/EC control, programmable lighting, climate control, and remote/cloud operation.",
    implementation :
        "The system combines an ESP32-based control unit with internal and external environmental sensing, pH and EC monitoring, water-temperature sensing, dosing and irrigation pumps, mixer circulation, relay-controlled grow lighting and 12 V climate loads, extraction/cooling control, and cloud/API connectivity for configuration and monitoring.",
    validation :
        "All integrated system modules operate as expected. Its sensing, irrigation, nutrient dosing, pH/EC management, grow-light control, climate-control modules, and cloud connectivity operate successfully as an integrated farming system.",
    tools : [
      "ESP32", "Environmental sensors", "pH/EC sensing",
      "Water temperature sensing", "Nutrient dosing pumps",
      "Irrigation and mixer pumps", "Grow-light control",
      "Extraction and cooling", "Wi-Fi/cloud API", "Automation"
    ],
  },
  "harvest-box-v2" : {
    category : "Smart Agriculture · Enclosed Vertical Farming · IoT",
    scope :
        "Harvest Box V2 is an enclosed automated vertical-farming cabinet designed to maintain controlled growing conditions for reliable crop production in a compact space. It combines environmental monitoring, irrigation and water management, nutrient dosing and pH/EC control, programmable lighting, extraction and cooling support, and remote/cloud operation.",
    implementation :
        "The system uses an ESP32-WROOM-DA Module 38-pin controller with a pH/EC RS-485 combo sensor, internal and external BME680 temperature/humidity sensors, and MOSFET/SSR outputs for the growing loads. MOSFET outputs are assigned to EC dosing 1, EC dosing 2, irrigation, pH dosing, and lighting; SSR outputs control extraction and the cooling system. 12 V pumps provide EC dosing 1, EC dosing 2, irrigation, pH dosing, and nutrient/water mixing. The controller initializes all modules and Wi-Fi, retrieves stored and server configuration, onboard the unit to the server, submits sensor readings and output status, and applies threshold-based control for cooling, extraction, pH dosing and EC dosing.",
    validation :
        "All integrated system modules operate as expected, including sensing and monitoring, irrigation and water management, nutrient dosing and pH/EC control, grow-light operation, extraction/cooling climate control, and cloud connectivity.",
    tools : [
      "ESP32-WROOM-DA", "RS-485 pH/EC combo sensor", "Internal/external BME680",
      "EC/pH dosing MOSFETs", "Irrigation MOSFET", "Lighting MOSFET",
      "Extraction SSR", "Cooling SSR", "12 V pumps", "Mixer pump",
      "Wi-Fi/cloud API"
    ],
  },
  "compact-harvest-v2" : {
    category : "Smart Agriculture · Compact Vertical Farming · IoT",
    scope :
        "Compact Harvest V2 is a compact automated controlled-environment farming system designed for efficient crop cultivation in a smaller footprint. It integrates environmental monitoring, irrigation and water management, nutrient dosing and pH/EC control, programmable grow lighting, extraction/cooling climate control, and remote/cloud operation.",
    implementation :
        "The system uses an ESP32-WROOM-DA Module 38-pin controller with an RS-485 pH/EC combo sensor and internal and external BME680 temperature/humidity sensors. MOSFET outputs control EC dosing 1, EC dosing 2, irrigation, pH dosing, and grow lighting, while SSR outputs control extraction and cooling. 12 V pumps provide EC dosing 1, EC dosing 2, irrigation, pH dosing, and mixing. The controller initializes modules and Wi-Fi, retrieves stored/server configuration, onboard the unit to the server, submits readings and output status, and applies threshold-based environmental, pH and EC control logic.",
    validation :
        "All integrated system modules operate as expected, including sensing and monitoring, irrigation and water management, nutrient dosing and pH/EC control, grow-light operation, extraction/cooling climate control, and cloud connectivity.",
    tools : [
      "ESP32-WROOM-DA", "RS-485 pH/EC combo sensor", "Internal/external BME680",
      "EC/pH dosing MOSFETs", "Irrigation MOSFET", "Lighting MOSFET",
      "Extraction SSR", "Cooling SSR", "12 V pumps", "Mixer pump",
      "Wi-Fi/cloud API"
    ],
  },
  "bloom-line" : {
    category : "Indoor Farming · Automated Growing Installation",
    scope :
        "Bloom Line is a space-efficient indoor farming installation designed for continuous controlled crop growth. Irrigation and grow lighting operate on configured time schedules, without cooling or fan modules.",
    implementation :
        "The system is based around scheduled irrigation and grow-light operation. It does not include environmental sensing, pH/EC control, nutrient dosing, ESP32 control, or Wi-Fi/cloud operation.",
    validation :
        "All installed modules operate as expected, with time-based irrigation and grow-light operation functioning successfully.",
    tools : [
      "Time-based irrigation", "Time-based grow-light control", "Automation"
    ],
  },
  "water-level-monitoring-and-control" : {
    category : "Tank Monitoring · Industrial Electronics · IoT",
    scope :
        "Water Level Monitoring and Control is an embedded tank-management system built around an ESP32 and a custom control PCB. It continuously measures tank water depth with an ultrasonic sensor, converts the measured distance into usable tank level and volume information, provides local operational feedback, supports manual and automatic pump operation, and synchronizes system status with Arduino IoT Cloud.",
    implementation :
        "Hardware implementation is centered on an ESP32 DevKit V1 and a custom PCB with ultrasonic sensing, local indication and control interfaces, relay driving for pump/valve loads, and power and operational-status circuitry. The system uses an ultrasonic trigger/echo interface, 10%–100% LED level indication, a 20×4 I2C LCD for setup and operating messages, push buttons for configuration and manual control, and a buzzer for critical-level alerts. The embedded firmware is implemented in Arduino/C++ under PlatformIO and includes device initialization, ultrasonic pulse timing and distance calculation, tank sensor-height and capacity configuration, water-level percentage and gallon-volume calculations, LED and LCD updates, pump relay control, manual/automatic mode handling, button/debounce interaction, low/high-level alarms, serial diagnostics, and Arduino IoT Cloud properties for remote monitoring/control. The repository includes the PCB design/artwork views, PlatformIO configuration, source firmware, CI/CD workflow, and packaged release binaries for deployment.",
    validation :
        "The project was assembled and commissioned as an integrated ESP32, PCB, ultrasonic sensing and pump-control system. Testing covered the embedded startup/configuration flow, ultrasonic distance acquisition and tank-level conversion, LCD and LED indication, push-button and manual-pump operation, relay and buzzer behavior, critical low/high-level alerts, automatic/manual operating modes, Arduino IoT Cloud synchronization, and the complete built firmware workflow. System modules were verified to operate together as expected; final commissioning should be repeated for the installed tank geometry, sensor mounting, relay load, supply, and alert thresholds.",
    tools : [
      "ESP32 DevKit V1", "Custom embedded control PCB", "Ultrasonic ranging",
      "Tank geometry calibration", "Arduino/C++ firmware", "PlatformIO",
      "20×4 I2C LCD", "Push-button HMI", "LED level indication",
      "Relay/pump driver", "Buzzer alarms", "Arduino IoT Cloud",
      "Serial diagnostics", "GitHub Actions CI/CD"
    ],
    repository : "https://github.com/Hossam-Mamdouh/Water_Level_Indicator",
  },
  "iot-based-ecg-monitoring-system" : {
    category : "Medical Electronics · IoT",
    scope :
        "IoT-Based ECG Monitoring System is an embedded, cloud-connected cardiac signal-monitoring prototype built to acquire a single-channel ECG waveform, detect electrode/lead disconnection, present readings locally through serial output and remotely through Arduino IoT Cloud.",
    implementation :
        "The system uses an ESP32 DOIT DevKit V1 (or compatible), an AD8232-class ECG front-end module and three electrodes to provide analog cardiac-signal acquisition. The ESP32 reads the ECG analog output on A0 and monitors the AD8232 lead-off outputs on digital pins 18 and 19. Arduino/C++ PlatformIO firmware initializes serial diagnostics and Arduino IoT Cloud, updates the cloud connection regularly, publishes the ECG_Value cloud property, detects lead-off conditions, sets the reported value to zero, and prints a lead-disconnection marker. The repository includes schematic diagrams and project photos documenting the wiring and assembled prototype.",
    validation :
        "The project was assembled and commissioned as an ESP32/ECG acquisition prototype. Functional verification covers analog ECG acquisition on A0, lead-off detection from both LO+ and LO− outputs, cloud updates and dashboard transmission, serial waveform/value monitoring, and disconnect handling. The repository presents a real-time monitoring/electronics prototype; it is not a certified medical device and should not be used for diagnosis or patient-safety decisions without formal clinical, filtering, sampling, EMC, isolation and safety validation.",
    tools : [
      "ESP32 DOIT DevKit V1", "AD8232 ECG front end", "Three electrodes",
      "Analog ECG acquisition", "Lead-off detection", "Arduino/C++ firmware",
      "PlatformIO", "Arduino IoT Cloud", "Serial monitoring",
      "Schematic and prototype PCB/wiring"
    ],
    repository : "https://github.com/Hossam-Mamdouh/ECG_Monitoring",
  },
  "medication-monitoring-system" : {
    category : "Medical Electronics · Medication Management · Embedded Systems",
    scope :
        "Medication Monitoring System is an embedded smart pill-box prototype for organizing one or two medications, configuring pill quantities and scheduled medication times, reminding the user through local visual/audio alerts, opening the corresponding compartment, and confirming that medication has been taken.",
    implementation :
        "The firmware uses an Arduino/ATmega controller, a 4×4 keypad, a 20×4 I2C LCD, DS1307 RTC, two servo-operated medication compartments, two IR presence/removal sensors, and a buzzer. At setup it allows selection of one or two medications, pill counts and scheduled hour/minute values. The main loop displays date/time and remaining counts, checks scheduled alarms, activates the buzzer and compartment door, waits for an IR sensor event indicating that medication was accessed, asks the user to confirm with the keypad, closes the compartment and decrements the remaining pill count. The keypad '#' function provides a reconfiguration workflow.",
    validation :
        "The project was developed and assembled as a medication reminder/dispenser prototype. Functional verification covers RTC date/time display, keypad configuration, pill-count display and decrementing, scheduled alarm checks, buzzer and LCD prompts, servo compartment opening/closing, IR-assisted access detection, and keypad confirmation. It is not presented here as a certified medical device; dispensing reliability, missed-dose behavior, sensor false positives/negatives, battery/power-loss behavior and clinical safety should be validated before patient use.",
    tools : [
      "Arduino", "4×4 keypad", "20×4 I2C LCD", "DS1307 RTC", "Servo motors",
      "IR sensors", "Buzzer", "Medication scheduling", "Compartment control"
    ],
  },
  "hand-gesture-controlled-car" : {
    category : "Assistive Robotics · Wearable Control · Health Monitoring",
    scope :
        "Hand Gesture Controlled Car is an assistive mobility prototype comprising a smart-glove transmitter and a receiver vehicle. The glove translates hand tilt into wireless movement commands and monitors vital signs, while the car executes motion, checks obstacles, provides status feedback and sends emergency GSM alerts.",
    implementation :
        "The two-node system uses Arduino Uno controllers. The smart glove incorporates a 3-axis accelerometer for X/Y/Z gesture detection, a SparkFun bio-sensor hub based on MAX32664/MAX30101 for heart-rate/SpO2 measurements, a 16×2 I2C LCD, and a 433 MHz RF link. It sends forward, backward, left, right, stop and emergency/health-alert commands. The receiver uses a second RF module, HC-SR04 ultrasonic distance sensing, dual DC motors with an L298N-class driver, status LEDs/buzzer and a SIM800L GSM module. Firmware handles RF command decoding, motor direction/PWM, forward-motion obstacle checks, and emergency SMS for general, heart-rate or oxygen alerts.",
    validation :
        "The project was assembled and commissioned as a two-unit glove-and-vehicle prototype. Functional verification includes accelerometer gesture thresholds, RF command transmission/reception, forward/backward/left/right/stop movement, ultrasonic collision checks and automatic stopping, LCD and status feedback, health-sensor readings, threshold alerts and GSM emergency-message behavior. Safety-critical assistive use requires additional mechanical guarding, fail-safe stopping, wireless-link loss behavior, battery design and clinical validation of health measurements.",
    tools : [
      "Arduino Uno", "3-axis accelerometer", "MAX32664/MAX30101 bio sensor",
      "16×2 I2C LCD", "433 MHz RF", "L298N motor driver", "DC motors",
      "HC-SR04", "SIM800L GSM", "Emergency SMS"
    ],
    repository : "https://github.com/Hossam-Mamdouh/Gestures_Controlled_Car",
  },
  "automated-solar-panel-cleaner-system" : {
    category : "Renewable Energy · Automation · Wireless Control",
    scope :
        "Automated Solar Panel Cleaner is a remote-controlled cleaning mechanism for moving a cleaning assembly across solar panels. It uses IR input for operator commands, RF for wireless transmitter-to-receiver communication, adjustable cleaning speed and coordinated motor control to perform an up/down cleaning cycle.",
    implementation :
        "The repository is divided into RF transmitter and RF receiver subsystems. The transmitter uses an Arduino Uno, NEC IR receiver, 433 MHz ASK RF module, status LED and potentiometer. IR commands start a cleaning cycle and adjust speed. The receiver uses Arduino Uno firmware, an RF receiver and motor-driver electronics to decode commands and control the cleaning mechanism. The repository documents DC-motor operation with H-bridge direction/enable pins and also includes receiver schematics showing step/direction motor signals. The system sends D/U status commands for down/up motion and R/L commands for speed changes, with serial monitoring for debugging.",
    validation :
        "The project was assembled and tested as an IR/RF-controlled cleaning prototype. Commissioning covered IR remote command recognition, transmitter RF output, receiver command decoding, potentiometer/speed adjustment, motor direction/enable behavior, down/up cleaning motion and serial status feedback. Full production validation should include panel-surface cleaning effectiveness, travel limits, emergency stopping, alignment, motor load/thermal behavior and weatherproofing.",
    tools : [
      "Arduino Uno", "NEC IR remote", "433 MHz RF/ASK", "RadioHead",
      "Potentiometer", "H-bridge/DC motor control",
      "Stepper/receiver motion signals", "Serial diagnostics",
      "Custom transmitter/receiver schematics"
    ],
    repository : "https://github.com/Hossam-Mamdouh/Solar_Panel_Cleaner",
  },
  "smart-irrigation-system" : {
    category : "Agriculture · Embedded Automation · Irrigation Control",
    scope :
        "Smart Irrigation System is a dual-zone automated irrigation controller that continuously monitors soil moisture and operates one pump and two solenoid valves according to configurable zone thresholds.",
    implementation :
        "The embedded system uses an Arduino Mega 2560, two analog soil-moisture sensors on A1/A2, active-Low relays, a shared pump relay and separate relays/solenoid valves for two irrigation zones. Firmware reads moisture continuously, applies Zone 1 and Zone 2 thresholds, starts the pump and opens only the required valve(s), closes a valve when that zone reaches its threshold, and stops the pump when no zone requires watering. Serial monitoring reports initialization, readings and relay/valve changes at 9600 baud. The repository includes PlatformIO/Arduino firmware, pin and threshold configuration, schematic diagrams and CI/release workflow assets.",
    validation :
        "The system was assembled and tested as a dual-zone irrigation controller. Commissioning covers moisture sensor readings, threshold behavior, active-Low relay polarity, pump and solenoid-valve switching, independent zone operation, pump shutdown when both zones are satisfied and serial status/diagnostics. Final field validation should include sensor calibration for soil type, valve/pump flow, supply/separation requirements and water-leak/fail-safe behavior.",
    tools : [
      "Arduino Mega 2560", "Analog soil-moisture sensors", "Active-Low relays",
      "Water pump", "Solenoid valves", "PlatformIO/Arduino firmware",
      "Serial diagnostics", "Schematic and wiring documentation"
    ],
    repository : "https://github.com/Hossam-Mamdouh/Smart_Irrigation_System",
  },
  "automated-garage-system" : {
    category : "Automation · Access Control · Embedded Systems",
    scope :
        "Automated Garage System is an Arduino-based garage-door controller with automatic vehicle detection, manual push-button operation, rain alerting, visual door-status indication and serial diagnostics.",
    implementation :
        "The system uses an Arduino Mega 2560, HC-SR04 ultrasonic echo/trigger interfaces, a servo-controlled door mechanism, normally-open manual button, rain sensor, buzzer and red/green status LEDs. Automatic mode monitors vehicle presence and opens/closes the door through timed servo movement, while a cooldown prevents repeated operations. Manual mode provides button-triggered door control and waits for vehicle-entry sequence before closing. Rain detection activates the buzzer independently of door operation. PlatformIO firmware uses NewPing and Servo libraries and provides 9600-baud distance/status diagnostics.",
    validation :
        "The project was assembled and tested as a garage-door automation prototype. Commissioning covers ultrasonic ranging/detection, servo open/close motion, automatic and manual operation sequences, cooldown/status behavior, LED indication, rain/buzzer alerting and serial diagnostics. Mechanical deployment requires final limit switches/position sensing, obstruction and safe-fail behavior, door-load sizing and weatherproofing.",
    tools : [
      "Arduino Mega 2560", "HC-SR04", "Servo motor", "Manual push button",
      "Rain sensor", "Buzzer", "Red/green LEDs", "NewPing", "PlatformIO/Arduino"
    ],
    repository : "https://github.com/Hossam-Mamdouh/Automated_Garage_System",
  },
  "esp32-based-industrial-iot-controller" : {
    category : "Industrial IoT · Embedded Hardware · PCB",
    scope :
        "ESP32-based Industrial IoT Controller is a two-layer industrial control PCB that interfaces field digital signals, 0–10 V and 4–20 mA sensors, relay loads and isolated RS-485 networks while providing USB-C access and protected 24 V power conversion.",
    implementation :
        "The KiCad 10 revision-1 hardware design uses an ESP32-WROOM-32E 8 MB module, CP2102N USB-to-UART interface, ADM2587EBRWZ isolated RS-485 transceiver, LM2596S-5 24 V-to-5 V converter and on-board 3.3 V logic supply. Four digital/industrial field inputs, one 0–10 V analog input, one 4–20 mA analog input and six opto-isolated 24 V relay groups are provided. The relays use JQC-3FF-class devices, BSS138 drivers and screw terminal load connections. USB-C supplies or interfaces 5 V/USB-UART circuitry, while the protected 24 V DC input powers external loads and the board converter. The repository includes schematic, PCB, BOM/placement, Gerber/drill, ODB++, 3D and PDF/manufacturing outputs.",
    validation :
        "The repository provides an assembly and validation checklist for solder/component orientation, rail measurements, USB-C and 24 V supply arrangements, digital and analog input test sources, low-energy isolated RS-485 bench testing, one-relay-at-a-time load testing and final creepage/clearance/EMC/enclosure review. Application firmware and a software setup guide are not included. Production commissioning requires qualified verification of input ranges/polarity, relay/load protection, isolation, fuse ratings, grounding, supply conflict prevention and final hazardous-voltage/current safety.",
    tools : [
      "ESP32-WROOM-32E", "KiCad 10", "CP2102N", "ADM2587EBRWZ", "LM2596S-5",
      "RS-485", "0–10 V input", "4–20 mA input", "JQC-3FF relays", "USB-C",
      "Gerber/ODB++/BOM"
    ],
    repository : "https://github.com/Hossam-Mamdouh/Industrial_IoT_Controller",
  },
  "microsd-audio-board" : {
    category : "Embedded Audio · Storage · Wearable Electronics",
    scope :
        "MicroSD Audio Board is a compact embedded audio and storage platform designed to combine removable MicroSD media, digital I2S microphone acquisition, USB-C connectivity and portable battery/power management.",
    implementation :
        "The board uses an ESP32-S3 embedded control platform to coordinate a MicroSD card interface and an I2S MEMS microphone, supporting audio capture/storage-oriented workflows and removable-media operation. USB-C provides the external interface and charging/power input, while battery management, regulated power circuitry and control/status elements support portable operation. The layout integrates boot/reset/user controls and the essential power, storage and audio subsystems in a compact custom PCB.",
    validation :
        "All integrated modules and tests passed successfully. Validation covered USB-C power and interface operation, battery charging and battery-powered operation, regulated power-rail stability, ESP32-S3 startup and boot/reset behavior, MicroSD card detection and read/write/storage access, I2S microphone clock/data/word-select operation and audio capture, boot/user controls and status indicators, and overall board integration.",
    tools : [
      "ESP32-S3-WROOM-1", "INMP441 I2S microphone", "MicroSD", "USB-C",
      "MCP73871", "MP1584 buck converter", "Battery management", "SD interface",
      "Boot/reset controls"
    ],
    repository : "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "arduino-uno-with-esp-12e" : {
    category : "Embedded Systems · Wireless · Custom PCB",
    scope :
        "Arduino Uno with ESP-12E is a custom Arduino Uno R3-style board with an integrated ESP-12E Wi-Fi module, USB interface, power regulation and programming circuitry for wireless embedded applications.",
    implementation :
        "The board combines an ATmega328P Arduino-compatible controller section with an ESP-12E ESP8266 wireless module on one PCB. The design includes USB-C/USB data interface circuitry, an onboard USB-to-UART programming stage, 5 V power input/regulation, reset and boot/programming controls, microcontroller headers and a dedicated ESP-12E interface section. It is intended to let the Arduino side and ESP-12E provide a combined wired MCU and Wi-Fi communication platform for IoT applications.",
    validation :
        "All integrated modules and tests passed successfully. Validation covered USB/power-input operation, regulated 5 V and 3.3 V rails, ATmega328P clock/reset/programming and GPIO/header operation, ESP-12E boot/reset and ESP8266 UART/Wi-Fi operation, Arduino and ESP-12E interface-level communication, wireless association/connectivity behavior, programming and firmware upload paths, USB-to-UART operation, reset/boot control, and overall board integration.",
    tools : [
      "ATmega328P", "Arduino Uno-compatible interface", "ESP-12E",
      "ESP8266 Wi-Fi", "USB-C/USB interface", "USB-to-UART",
      "5 V power regulation", "Programming/reset controls", "Custom PCB"
    ],
    repository : "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "stepper-motor-conveyor-arm" : {
    category : "Automation · Motion Control · Custom PCB",
    scope :
        "Stepper Motor Conveyor Arm is an automated object-handling system combining a conveyor mechanism and a motorized arm, with a custom control PCB for precise motion, limit sensing and motor-driver interfacing.",
    implementation :
        "The attached schematic centers on an ATmega32A8P microcontroller and provides stepper/conveyor motion interfaces, limit-switch inputs, motor-driver circuitry and USB-C/USB, 5 V regulation and programming sections. The board includes an RX/TX programming interface and status/control components for coordinating motor motion and machine position. The project is designed to move objects through a conveyor and position or actuate a handling arm for repeatable pickup, transfer or sorting operations.",
    validation :
        "All integrated modules and tests passed successfully. Validation covered 5 V/USB power and programming-interface operation, microcontroller clock/reset/programming behavior, motor-driver and stepper/conveyor outputs, limit-switch inputs and travel-end detection, arm/conveyor motion and direction control, repeatable positioning/handling sequences, serial/debug or control interface behavior, and overall PCB and mechanical integration.",
    tools : [
      "ATmega32A8P", "Stepper motor control", "Conveyor", "Limit switches",
      "Motor driver", "USB-C/USB", "5 V regulation", "Programming interface",
      "Custom PCB"
    ],
    repository : "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "terminal-tedium" : {
    category : "Audio Electronics · Eurorack · Digital Effects",
    scope :
        "Terminal Tedium is a custom audio synthesis/effects platform combining digital audio processing, analog audio I/O and Eurorack-style control-voltage interfaces in a compact PCB/embedded system.",
    implementation :
        "The schematic is built around a WM8731 audio codec/DAC-ADC, Raspberry Pi Zero digital control platform, MCP3208 SPI ADC, TL074/MCP6004 analog stages and Eurorack-style input/output jack interfaces. I2S connects codec and processor audio, I2C handles codec control, and SPI provides CV ADC communication. Analog sections include input/output gain/buffering, potentiometer/CV controls, codec audio outputs, LEDs/buttons and multiple voltage rails. The board includes Eurorack ±12 V power conversion, +5 V/+3.3 V regulation, analog reference voltages and audio protection/signal-conditioning circuitry.",
    validation :
        "All integrated modules and tests passed successfully. Validation covered codec, Raspberry Pi and power-supply startup; I2S, I2C and SPI communication; ADC and potentiometer/CV input conversion; analog input/output buffering and scaling; codec channel operation; buttons/LED/control interfaces; Eurorack audio/CV patching; and overall system integration.",
    tools : [
      "WM8731 codec", "Raspberry Pi Zero", "MCP3208 ADC",
      "TL074/MCP6004 op amps", "I2S", "I2C", "SPI", "CV/potentiometer inputs",
      "Eurorack audio I/O", "±12 V power"
    ],
    repository : "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "esp32-temperature-controller" : {
    category : "Embedded Control · Climate Electronics · PCB",
    scope :
        "ESP32 Temperature Controller is a custom embedded control PCB for temperature/humidity monitoring, local indication, buzzer feedback and relay-driven output control.",
    implementation :
        "The schematic includes an ESP32-class control module, DHT22 temperature/humidity interface, 12 V to 5 V/3.3 V regulation, RGB and status LEDs, buzzer and transistor drive circuitry, relay/driver stages and a 3-pin controlled output block. The controller is arranged to acquire environmental data, indicate status locally, drive audible/visual alerts and operate a relay-controlled load such as heating/cooling or climate equipment.",
    validation :
        "All integrated modules and tests passed successfully. Validation covered 12 V input and 5 V/3.3 V regulated rails, ESP32 startup/reset and GPIO operation, DHT22 temperature/humidity acquisition, sensor read stability and status indication, RGB/status LED control, buzzer and transistor-driver operation, relay energizing/de-energizing and controlled-output behavior, and overall PCB integration.",
    tools : [
      "ESP32", "DHT22", "Relay driver", "Buzzer", "RGB/status LEDs",
      "12 V input", "5 V/3.3 V regulation", "Climate output control",
      "Custom PCB"
    ],
    repository : "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "lipo-battery-charger" : {
    category : "Power Electronics · Battery Management · PCB",
    scope :
        "Li-Po Battery Charger is a USB-C 1S Li-Po charging and power-management PCB that provides protected battery charging, system-power distribution and a regulated 3.3 V supply.",
    implementation :
        "The schematic uses USB-C input and protection components, an MCP73871 battery charger/system-power controller, battery sensing/prog/charge-status interfaces and status LEDs. A buck converter provides 5 V-to-3.3 V conversion, while DW01A battery protection with FS8205A switches protects the 1S battery connection. The board separates USB, system and battery rails and includes charging/status indication, programming resistors, decoupling and battery/load connectors.",
    validation :
        "All integrated modules and tests passed successfully. Validation covered USB-C input/polarity and protection behavior, MCP73871 charging and system-power-path operation, charge/status indication, battery sensing and programming settings, DW01A/FS8205A over-charge/over-discharge/over-current protection behavior, 5 V rail operation, 3.3 V buck regulation and load stability, battery/system/USB power transitions and overall PCB integration.",
    tools : [
      "USB-C", "MCP73871", "DW01A", "FS8205A", "MP1584 buck converter",
      "1S Li-Po", "Battery protection", "Charge/status LEDs", "3.3 V regulation"
    ],
    repository : "https://github.com/Hossam-Mamdouh/Li-Po_Battery_Charger",
  },
  "ds3231-rtc-module" : {
    category : "Embedded Electronics · Real-Time Clock · PCB",
    scope :
        "DS3231 RTC Module is a custom real-time clock board for accurate timekeeping and I2C integration in embedded systems.",
    implementation :
        "The schematic centers on a DS3231 real-time clock, AT24C32 I2C EEPROM, 32.768 kHz crystal, CR2032 battery backup, VBAT supply diode/conditioning, I2C pull-ups and screw/header connectors for module integration. SDA, SCL and interrupt/status circuitry is brought to the external interfaces, with local 220 Ω/LED indication and 1 kΩ pull-ups around the attached headers.",
    validation :
        "All integrated modules and tests passed successfully. Validation covered 5 V supply and RTC rail operation, DS3231 I2C communication, time/date read/write and RTC keep-running behavior, AT24C32 EEPROM I2C access and storage, 32.768 kHz oscillator operation, battery backup transition and retention, interrupt/signal-header operation, LED indication and overall PCB integration.",
    tools : [
      "DS3231", "AT24C32", "32.768 kHz crystal", "CR2032 backup", "I2C",
      "RTC headers", "EEPROM", "LED indication", "Custom PCB"
    ],
    repository : "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "5v-to-12v-voltage-booster" : {
    category : "Power Electronics · DC-DC Conversion · PCB",
    scope :
        "The 5 V to 12 V Voltage Booster is a compact switching DC-DC converter PCB designed to raise a 5 V input supply to a regulated 12 V output.",
    implementation :
        "The schematic uses an LM2698 switching converter/controller, input/output connectors, input and output capacitors, a 10 µH inductor, Schottky/rectifier diode and feedback-divider resistors for setting the 12 V output. The supply section includes input bypassing and output filtering for stable operation of downstream loads.",
    validation :
        "All integrated modules and tests passed successfully. Validation covered 5 V input and startup behavior, LM2698 switching operation, feedback-divider and 12 V output regulation, output ripple and stability, input/output filtering, loaded operation and overall PCB integration.",
    tools : [
      "LM2698", "Switch-mode DC-DC conversion", "5 V input", "12 V output",
      "Feedback divider", "Inductor", "Schottky diode", "Input/output filtering"
    ],
    repository : "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
};

const
    projectRecords =
        {
          "compact-harvest-v1" : [
            "Compact Harvest V1",
            "A compact, enclosed vertical farming system integrating LED grow lighting, automated irrigation, water and nutrient management, and environmental control for year-round indoor crop cultivation.",
            "Compact_Harvest_V1.jpg",
            "Compact Harvest V1 – Automated Vertical Farming System",
            [
              "Vertical Farming", "LED Grow Lighting", "Automated Irrigation",
              "Nutrient Management", "Climate Control"
            ],
          ],
          "fertigation-system-for-greenhouses" : [
            "Fertigation System for Greenhouses",
            "An automated ESP32-based greenhouse fertigation system featuring industrial pH/EC monitoring, four-channel nutrient dosing, automated irrigation and mixing pumps, local e-paper HMI, and cloud connectivity.",
            "Fertigation_System_for_Greenhouses.png",
            "Fertigation System for Greenhouses",
            [
              "ESP32", "pH/EC Monitoring", "Nutrient Dosing",
              "RS-485 Modbus RTU", "Irrigation Automation", "E-Paper HMI"
            ],
          ],
          "climate-control" : [
            "Climate Control",
            "An ESP32-based greenhouse automation system integrating climate monitoring, VFD-controlled ventilation, evaporative cooling, grow-light scheduling, isolated AC switching, and Wi-Fi-enabled monitoring and configuration.",
            "Climate_Control.jpg",
            "Climate Control – Smart Greenhouse Climate Automation",
            [
              "ESP32", "Greenhouse climate control", "VFD / Modbus RTU",
              "AC SSR outputs", "TFT interface", "Wi-Fi / OTA"
            ]
          ],
          "climatesync" : [
            "ClimateSync",
            "An industrial IoT climate-monitoring system measuring temperature, humidity, CO₂, atmospheric pressure, and light intensity, with RS-485 Modbus RTU connectivity for greenhouse monitoring and centralized control integration.",
            "ClimateSync.jpg",
            "ClimateSync – Industrial IoT Climate Monitoring System",
            [
              "Industrial IoT", "Environmental Monitoring", "RS-485",
              "Modbus RTU", "Greenhouse"
            ],
          ],
          "stm32-based-industrial-motor-controller" : [
            "STM32-based Industrial Motor Controller",
            "An STM32-based industrial motor controller featuring servo motor control with encoder feedback, two DC motor channels with limit switches, and 24V relay outputs. Includes isolated RS485 communication, isolated relay power supply, USB-C connectivity, SWD programming/debugging, and integrated power management.",
            "STM32-based_Industrial_Motor_Controller.png",
            "STM32-based Industrial Motor Controller PCB",
            [ "STM32", "Motor Control", "PCB Design" ]
          ],
          "statement-piece" : [
            "Statement Piece",
            "A fully automated vertical farming unit designed to deliver fresh, harvest-ready crops through integrated growing, environmental monitoring, nutrient control, and an intuitive touchscreen interface.",
            "Statement_Piece.jpg",
            "Statement Piece automated agricultural unit",
            [ "Smart Agriculture", "Automation", "IoT" ]
          ],
          "compact-harvest-v3" : [
            "Compact Harvest V3",
            "A compact vertical farming system designed for automated crop cultivation, combining LED lighting, pH and EC monitoring and control, environmental monitoring, and intelligent control to deliver fresh, harvest-ready produce year-round.",
            "Compact_Harvest_V3.jpg",
            "Compact Harvest V3 automated agricultural unit",
            [ "Smart Agriculture", "Automation", "IoT" ]
          ],
          "harvest-box-v3" : [
            "Harvest Box V3",
            "A fully automated vertical farming cabinet built to maintain ideal growing conditions in a compact space, using LED lighting, nutrient management, pH and EC monitoring, and environmental control for consistent, fresh, harvest-ready produce throughout the year.",
            "Harvest_Box_V3.jpg",
            "Harvest Box V3 automated vertical farming unit",
            [ "Smart Agriculture", "Automation", "IoT" ]
          ],
          "harvest-box-v2" : [
            "Harvest Box V2",
            "An enclosed vertical farming system that automates essential crop-care processes in a compact cabinet, combining LED lighting, nutrient management, pH and EC monitoring, and environmental control to deliver healthy, fresh, harvest-ready produce.",
            "Harvest_Box_V2.jpg",
            "Harvest Box V2 automated vertical farming unit",
            [ "Smart Agriculture", "Automation", "IoT" ]
          ],
          "compact-harvest-v2" : [
            "Compact Harvest V2",
            "A compact automated farming system that creates a controlled environment for efficient crop cultivation, combining LED lighting, nutrient management, pH and EC monitoring, and environmental control to support healthy, fresh, harvest-ready produce.",
            "Compact_Harvest_V2.jpg",
            "Compact Harvest V2 automated vertical farming unit",
            [ "Smart Agriculture", "Automation", "IoT" ]
          ],
          "bloom-line" : [
            "Bloom Line",
            "A space-efficient indoor farming installation that integrates LED lighting and nutrient management to support healthy plants and continuous, harvest-ready growth.",
            "Bloom_Line.jpg", "Bloom Line indoor vertical farming installation",
            [ "Smart Agriculture", "Automation", "IoT" ]
          ],
          "water-level-monitoring-and-control" : [
            "Water Level Monitoring and Control",
            "An embedded tank-management system built around an ESP32 and custom control PCB. It measures water depth with an ultrasonic sensor, converts readings into tank level and volume information, provides LCD and LED feedback, supports manual and automatic pump operation, includes buzzer alerts, and connects to Arduino IoT Cloud.", "Water_Level_Indicator.png",
            "Water Level Monitoring and Control",
            [
              "ESP32", "Custom PCB", "Ultrasonic sensing", "Pump control",
              "LCD/LED indication", "Arduino IoT Cloud"
            ]
          ],
          "iot-based-ecg-monitoring-system" : [
            "IoT-Based ECG Monitoring System",
            "An embedded, cloud-connected single-channel ECG monitoring prototype using an ESP32 and AD8232-based acquisition front end. It measures ECG signals, detects lead disconnection, provides serial monitoring, and publishes readings to Arduino IoT Cloud.",
            "ECG_Monitoring_System.png", "IoT-Based ECG Monitoring System",
            [
              "ESP32", "AD8232", "ECG acquisition", "Lead-off detection",
              "Arduino IoT Cloud"
            ]
          ],
          "medication-monitoring-system" : [
            "Medication Monitoring System",
            "An embedded smart pill-box prototype with keypad setup, RTC-based medication schedules, LCD/buzzer reminders, servo-operated compartments, IR-assisted medication detection and take-confirmation.",
            "Medication_Monitoring_System.png", "Medication Monitoring System",
            [
              "Arduino", "Keypad", "RTC", "Servo compartments", "IR sensors",
              "Medication alerts"
            ]
          ],
          "hand-gesture-controlled-car" : [
            "Hand Gesture Controlled Car",
            "An assistive glove-and-vehicle system that uses accelerometer gestures for wireless RF control, onboard vital-sign monitoring, ultrasonic obstacle detection and GSM emergency alerts.",
            "Hand_Gesture_Controlled_Car.png", "Hand Gesture Controlled Car",
            [
              "Arduino Uno", "Accelerometer", "433 MHz RF", "L298N",
              "Ultrasonic sensor", "GSM"
            ]
          ],
          "automated-solar-panel-cleaner-system" : [
            "Automated Solar Panel Cleaner System",
            "A remote-controlled solar-panel cleaning mechanism using IR commands, RF transmitter/receiver modules, adjustable speed and coordinated motor control for an up/down cleaning cycle.",
            "Solar_Panel_Cleaner.png", "Automated Solar Panel Cleaner System",
            [
              "Arduino Uno", "IR remote", "RF/ASK", "Motor control",
              "Potentiometer", "Cleaning automation"
            ]
          ],
          "smart-irrigation-system" : [
            "Smart Irrigation System",
            "An automated irrigation system that monitors real-time soil moisture levels and controls pump and valve operation to reduce water waste and improve irrigation efficiency.",
            "Smart_Irrigation_System.png", "Smart Irrigation System",
            [ "Automation", "Sensors", "Control Logic" ]
          ],
          "automated-garage-system" : [
            "Automated Garage System",
            "An Arduino Mega garage-door controller with ultrasonic vehicle detection, automatic/manual operation, rain alerts, servo door control and LED status indication.",
            "Automated_Garage_System.png", "Automated Garage System",
            [
              "Arduino Mega", "HC-SR04", "Servo door", "Rain sensor", "Buzzer",
              "Status LEDs"
            ]
          ],
          "esp32-based-industrial-iot-controller" : [
            "ESP32-based Industrial IoT Controller",
            "A two-layer industrial ESP32 control PCB with digital/analog field inputs, six relay outputs, isolated RS-485, USB-C access and protected 24 V power conversion.",
            "Industrial_IoT_Controller.png",
            "ESP32-based Industrial IoT Controller",
            [
              "ESP32-WROOM-32E", "KiCad", "Field I/O", "Relays", "RS-485",
              "24 V power"
            ]
          ],
          "microsd-audio-board" : [
            "MicroSD Audio Board",
            "An ESP32-S3 embedded audio/storage board combining MicroSD, an I2S microphone, USB-C, battery charging and regulated power circuitry.",
            "MicroSD_Audio_Board.png", "MicroSD Audio Board",
            [
              "ESP32-S3", "I2S microphone", "MicroSD", "USB-C",
              "Battery management"
            ]
          ],
          "arduino-uno-with-esp-12e" : [
            "Arduino Uno with ESP-12E",
            "A custom Arduino Uno R3-compatible PCB integrating an ESP-12E Wi-Fi module, USB programming/interface circuitry and regulated power for wireless embedded applications.",
            "Arduino_Uno_with_ESP-12E.png", "Arduino Uno with ESP-12E",
            [
              "ATmega328P", "ESP-12E", "ESP8266 Wi-Fi", "USB interface",
              "Custom PCB"
            ]
          ],
          "stepper-motor-conveyor-arm" : [
            "Stepper Motor Conveyor Arm",
            "A custom PCB-controlled conveyor and motorized arm system for repeatable object handling, positioning and sorting operations.",
            "Stepper_Motor_Conveyor_Arm.png", "Stepper Motor Conveyor Arm",
            [
              "Stepper motor", "Conveyor", "Limit switches", "Motor driver",
              "Custom PCB"
            ]
          ],
          "terminal-tedium" : [
            "Terminal Tedium",
            "A Eurorack-oriented digital effects and audio processing board using a Raspberry Pi, WM8731 codec, analog control/CV interfaces and I/O conditioning.",
            "Terminal_Tedium.png", "Terminal Tedium",
            [
              "Raspberry Pi", "WM8731", "I2S/I2C/SPI", "CV controls",
              "Eurorack I/O"
            ]
          ],
          "esp32-temperature-controller" : [
            "ESP32 Temperature Controller",
            "A custom ESP32 climate-control PCB with DHT22 sensing, visual/audio status indication and relay-controlled output.",
            "ESP32_Temperature_Controller.png", "ESP32 Temperature Controller",
            [ "ESP32", "DHT22", "Relay control", "Buzzer", "Status LEDs" ]
          ],
          "lipo-battery-charger" : [
            "Li-Po Battery Charger",
            "A USB-C 1S Li-Po charging and power-management PCB with battery protection, charge/status indication and regulated 3.3 V output.",
            "LiPo_Battery_Charger.png", "Li-Po Battery Charger",
            [ "USB-C", "MCP73871", "DW01A", "FS8205A", "3.3 V regulation" ]
          ],
          "ds3231-rtc-module" : [
            "DS3231 RTC Module",
            "A custom DS3231 real-time clock board with I2C EEPROM, battery backup, interrupt/RTC headers and visual status indication.",
            "DS3231_RTC_Module.png", "DS3231 RTC Module",
            [ "DS3231", "AT24C32", "I2C", "Battery backup", "RTC headers" ]
          ],
          "5v-to-12v-voltage-booster" : [
            "5V to 12V Voltage Booster",
            "A compact LM2698-based switching converter PCB that raises 5 V input to a regulated 12 V output for downstream loads.",
            "5V_to_12V_Voltage_Booster.png", "5V to 12V Voltage Booster",
            [
              "LM2698", "Switch-mode conversion", "5 V input", "12 V output",
              "Power PCB"
            ]
          ],
        };

const params = new URLSearchParams(window.location.search);
const requestedSlug = params.get("project");

const setText = (id, text) => {
  const element = document.getElementById(id);
  if (element)
    element.textContent = text;
};

function loadProject() {
  if (!requestedSlug) {
    setText("project-title", "Project not specified");
    setText("project-summary", "Return to the portfolio and select a project.");
    return;
  }

  const normalizedSlug =
      requestedSlug === "water-level-monitoring-and-control-pcb"
          ? "water-level-monitoring-and-control"
          : requestedSlug;
  const record = projectRecords[normalizedSlug];
  if (!record) {
    setText("project-title", "Project not found");
    setText("project-summary", "The selected project could not be found.");
    return;
  }

  const [title, portfolioSummary, imageFile, imageAlt, cardTags] = record;
  const details = projectData[normalizedSlug] || {
    category : cardTags.slice(0, 2).join(" · ") || "Engineering Project",
    scope : portfolioSummary,
    implementation :
        "The portfolio summary establishes the project scope. Detailed architecture, schematic, firmware, and test documentation should be added from the project source.",
    validation :
        "No additional public technical evidence was identified in the available GitHub inventory.",
    tools : cardTags,
  };

  setText("project-title", title);
  setText("project-summary", portfolioSummary);
  setText("project-category", details.category);
  setText("project-overview", portfolioSummary);
  setText("project-scope", details.scope);
  setText("project-implementation", details.implementation);
  setText("project-validation", details.validation);
  document.title = `${title} | Hossam Mamdouh`;

  const projectImage = document.getElementById("project-image");
  projectImage.src = `../images/${imageFile}`;
  projectImage.alt = imageAlt;

  const tagsContainer = document.getElementById("project-tags");
  tagsContainer.replaceChildren();
  details.tools.slice(0, 6).forEach((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    tagsContainer.appendChild(item);
  });

  const toolsContainer = document.getElementById("project-tools");
  toolsContainer.replaceChildren();
  details.tools.forEach((tool) => {
    const item = document.createElement("li");
    item.textContent = tool;
    toolsContainer.appendChild(item);
  });

  const repositoryLink = document.getElementById("project-repository");
  if (!["microsd-audio-board", "stepper-motor-conveyor-arm",
        "arduino-uno-with-esp-12e", "terminal-tedium",
        "esp32-temperature-controller", "lipo-battery-charger",
        "ds3231-rtc-module", "5v-to-12v-voltage-booster"]
           .includes(normalizedSlug) &&
      details.repository) {
    repositoryLink.href = details.repository;
    repositoryLink.hidden = false;
  } else {
    repositoryLink.hidden = true;
  }
}

loadProject();
