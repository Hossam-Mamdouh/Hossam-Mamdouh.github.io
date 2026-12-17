const slugify = (value) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const projectData = {
  "statement-piece": {
    category: "Smart Agriculture · Touchscreen Control · Embedded Automation",
    scope: "A full-scale automated vertical-farming system designed to deliver fresh, harvest-ready crops through coordinated environmental, irrigation, lighting, nutrient, cloud, and operator-control functions.",
    implementation: "Statement Piece integrates a touchscreen operator interface with the growing system's automation modules. The main modules are environmental sensing and monitoring, grow-light scheduling and control, irrigation and water delivery control, nutrient-management and pH/EC monitoring, crop-environment control, cloud connectivity, and the central embedded controller that coordinates the system.",
    validation: "The integrated system modules operate successfully, supporting healthy plant growth, a good user experience through the touchscreen interface, and cloud connectivity.",
    tools: ["Touchscreen HMI", "Embedded control", "Environmental sensors", "Grow-light control", "Irrigation control", "Nutrient management", "pH/EC monitoring", "Cloud connectivity", "Automation"],
  },
  "compact-harvest-v3": {
    category: "Smart Agriculture · Compact Vertical Farming · IoT",
    scope: "Compact Harvest V3 is a compact vertical-farming unit that creates a controlled environment for automated crop cultivation. It combines environmental sensing and monitoring, precision water and irrigation management, nutrient dosing and pH/EC control, programmable grow-light operation, extraction and cooling for climate management, and a local control/display interface. Remote/cloud connectivity supports configuration, monitoring, and reporting of the system's operating status.",
    implementation: "Compact Harvest V3 combines an embedded control unit with internal and external environmental sensing, RS-485 pH/EC and water-quality sensing, scheduled lighting, irrigation control, nutrient dosing, circulation/mixing, extraction and cooling modules. The system uses 12 V pumps for irrigation, EC dosing, pH dosing, and mixing, plus MOSFET/relay outputs for dosing, lighting and irrigation and SSR-controlled extraction/cooling loads. A local 2.13-inch e-paper display provides on-unit status, while Wi-Fi/cloud/API connectivity supports remote configuration and system reporting.",
    validation: "Compact Harvest V3 was validated as an integrated operating system. Its sensing, irrigation, nutrient dosing, pH/EC management, grow-light control, climate-control modules, local status display, and cloud connectivity operate as expected together.",
    tools: ["ESP32", "Internal/external BME680", "RS-485 pH/EC sensor", "2.13-inch e-paper display", "12 V pumps", "Dosing control", "Irrigation", "Lighting control", "Extraction fan", "Cooling system", "Wi-Fi/cloud API"],
  },
  "harvest-box-v3": {
    category: "Smart Agriculture · Enclosed Vertical Farming · IoT",
    scope: "Harvest Box V3 is an enclosed automated vertical-farming cabinet designed to maintain stable growing conditions for consistent crop production in a compact installation. It integrates environmental monitoring, water and irrigation management, nutrient dosing and pH/EC control, programmable lighting, climate control, and remote/cloud operation.",
    implementation: "The system combines an ESP32-based control unit with internal and external environmental sensing, pH and EC monitoring, water-temperature sensing, dosing and irrigation pumps, mixer circulation, relay-controlled grow lighting and 12 V climate loads, extraction/cooling control, and cloud/API connectivity for configuration and monitoring.",
    validation: "All integrated system modules operate as expected. Its sensing, irrigation, nutrient dosing, pH/EC management, grow-light control, climate-control modules, and cloud connectivity operate successfully as an integrated farming system.",
    tools: ["ESP32", "Environmental sensors", "pH/EC sensing", "Water temperature sensing", "Nutrient dosing pumps", "Irrigation and mixer pumps", "Grow-light control", "Extraction and cooling", "Wi-Fi/cloud API", "Automation"],
  },
  "harvest-box-v2": {
    category: "Smart Agriculture · Enclosed Vertical Farming · IoT",
    scope: "Harvest Box V2 is an enclosed automated vertical-farming cabinet designed to maintain controlled growing conditions for reliable crop production in a compact space. It combines environmental monitoring, irrigation and water management, nutrient dosing and pH/EC control, programmable lighting, extraction and cooling support, and remote/cloud operation.",
    implementation: "The system uses an ESP32-WROOM-DA Module 38-pin controller with a pH/EC RS-485 combo sensor, internal and external BME680 temperature/humidity sensors, and MOSFET/SSR outputs for the growing loads. MOSFET outputs are assigned to EC dosing 1, EC dosing 2, irrigation, pH dosing, and lighting; SSR outputs control extraction and the cooling system. 12 V pumps provide EC dosing 1, EC dosing 2, irrigation, pH dosing, and nutrient/water mixing. The controller initializes all modules and Wi-Fi, retrieves stored and server configuration, onboard the unit to the server, submits sensor readings and output status, and applies threshold-based control for cooling, extraction, pH dosing and EC dosing.",
    validation: "All integrated system modules operate as expected, including sensing and monitoring, irrigation and water management, nutrient dosing and pH/EC control, grow-light operation, extraction/cooling climate control, and cloud connectivity.",
    tools: ["ESP32-WROOM-DA", "RS-485 pH/EC combo sensor", "Internal/external BME680", "EC/pH dosing MOSFETs", "Irrigation MOSFET", "Lighting MOSFET", "Extraction SSR", "Cooling SSR", "12 V pumps", "Mixer pump", "Wi-Fi/cloud API"],
  },
  "compact-harvest-v2": {
    category: "Smart Agriculture · Compact Vertical Farming · IoT",
    scope: "Compact Harvest V2 is a compact automated controlled-environment farming system designed for efficient crop cultivation in a smaller footprint. It integrates environmental monitoring, irrigation and water management, nutrient dosing and pH/EC control, programmable grow lighting, extraction/cooling climate control, and remote/cloud operation.",
    implementation: "The system uses an ESP32-WROOM-DA Module 38-pin controller with an RS-485 pH/EC combo sensor and internal and external BME680 temperature/humidity sensors. MOSFET outputs control EC dosing 1, EC dosing 2, irrigation, pH dosing, and grow lighting, while SSR outputs control extraction and cooling. 12 V pumps provide EC dosing 1, EC dosing 2, irrigation, pH dosing, and mixing. The controller initializes modules and Wi-Fi, retrieves stored/server configuration, onboard the unit to the server, submits readings and output status, and applies threshold-based environmental, pH and EC control logic.",
    validation: "All integrated system modules operate as expected, including sensing and monitoring, irrigation and water management, nutrient dosing and pH/EC control, grow-light operation, extraction/cooling climate control, and cloud connectivity.",
    tools: ["ESP32-WROOM-DA", "RS-485 pH/EC combo sensor", "Internal/external BME680", "EC/pH dosing MOSFETs", "Irrigation MOSFET", "Lighting MOSFET", "Extraction SSR", "Cooling SSR", "12 V pumps", "Mixer pump", "Wi-Fi/cloud API"],
  },
  "bloom-line": {
    category: "Indoor Farming · Automated Growing Installation",
    scope: "Bloom Line is a space-efficient indoor farming installation designed for continuous controlled crop growth. Irrigation and grow lighting operate on configured time schedules, without cooling or fan modules.",
    implementation: "The system is based around scheduled irrigation and grow-light operation. It does not include environmental sensing, pH/EC control, nutrient dosing, ESP32 control, or Wi-Fi/cloud operation.",
    validation: "All installed modules operate as expected, with time-based irrigation and grow-light operation functioning successfully.",
    tools: ["Time-based irrigation", "Time-based grow-light control", "Automation"],
  },
  "water-level-monitoring-and-control": {
    category: "Tank Monitoring · Industrial Electronics · IoT",
    scope: "Water Level Monitoring and Control is an embedded tank-management system built around an ESP32 and a custom control PCB. It continuously measures tank water depth with an ultrasonic sensor, converts the measured distance into usable tank level and volume information, provides local operational feedback, supports manual and automatic pump operation, and synchronizes system status with Arduino IoT Cloud.",
    implementation: "Hardware implementation is centered on an ESP32 DevKit V1 and a custom PCB with ultrasonic sensing, local indication and control interfaces, relay driving for pump/valve loads, and power and operational-status circuitry. The system uses an ultrasonic trigger/echo interface, 10%–100% LED level indication, a 20×4 I2C LCD for setup and operating messages, push buttons for configuration and manual control, and a buzzer for critical-level alerts. The embedded firmware is implemented in Arduino/C++ under PlatformIO and includes device initialization, ultrasonic pulse timing and distance calculation, tank sensor-height and capacity configuration, water-level percentage and gallon-volume calculations, LED and LCD updates, pump relay control, manual/automatic mode handling, button/debounce interaction, low/high-level alarms, serial diagnostics, and Arduino IoT Cloud properties for remote monitoring/control. The repository includes the PCB design/artwork views, PlatformIO configuration, source firmware, CI/CD workflow, and packaged release binaries for deployment.",
    validation: "The project was assembled and commissioned as an integrated ESP32, PCB, ultrasonic sensing and pump-control system. Testing covered the embedded startup/configuration flow, ultrasonic distance acquisition and tank-level conversion, LCD and LED indication, push-button and manual-pump operation, relay and buzzer behavior, critical low/high-level alerts, automatic/manual operating modes, Arduino IoT Cloud synchronization, and the complete built firmware workflow. System modules were verified to operate together as expected; final commissioning should be repeated for the installed tank geometry, sensor mounting, relay load, supply, and alert thresholds.",
    tools: ["ESP32 DevKit V1", "Custom embedded control PCB", "Ultrasonic ranging", "Tank geometry calibration", "Arduino/C++ firmware", "PlatformIO", "20×4 I2C LCD", "Push-button HMI", "LED level indication", "Relay/pump driver", "Buzzer alarms", "Arduino IoT Cloud", "Serial diagnostics", "GitHub Actions CI/CD"],
    repository: "https://github.com/Hossam-Mamdouh/Water_Level_Indicator",
  },
  "iot-based-ecg-monitoring-system": {
    category: "Medical Electronics · IoT",
    scope: "IoT-Based ECG Monitoring System is an embedded, cloud-connected cardiac signal-monitoring prototype built to acquire a single-channel ECG waveform, detect electrode/lead disconnection, present readings locally through serial output and remotely through Arduino IoT Cloud.",
    implementation: "The system uses an ESP32 DOIT DevKit V1 (or compatible), an AD8232-class ECG front-end module and three electrodes to provide analog cardiac-signal acquisition. The ESP32 reads the ECG analog output on A0 and monitors the AD8232 lead-off outputs on digital pins 18 and 19. Arduino/C++ PlatformIO firmware initializes serial diagnostics and Arduino IoT Cloud, updates the cloud connection regularly, publishes the ECG_Value cloud property, detects lead-off conditions, sets the reported value to zero, and prints a lead-disconnection marker. The repository includes schematic diagrams and project photos documenting the wiring and assembled prototype.",
    validation: "The project was assembled and commissioned as an ESP32/ECG acquisition prototype. Functional verification covers analog ECG acquisition on A0, lead-off detection from both LO+ and LO− outputs, cloud updates and dashboard transmission, serial waveform/value monitoring, and disconnect handling. The repository presents a real-time monitoring/electronics prototype; it is not a certified medical device and should not be used for diagnosis or patient-safety decisions without formal clinical, filtering, sampling, EMC, isolation and safety validation.",
    tools: ["ESP32 DOIT DevKit V1", "AD8232 ECG front end", "Three electrodes", "Analog ECG acquisition", "Lead-off detection", "Arduino/C++ firmware", "PlatformIO", "Arduino IoT Cloud", "Serial monitoring", "Schematic and prototype PCB/wiring"],
    repository: "https://github.com/Hossam-Mamdouh/ECG_Monitoring",
  },
  "medication-monitoring-system": {
    category: "Medical Electronics · Embedded Systems",
    scope: "A smart pill box that supports medication schedules using sensing, dispensing hardware, and patient-facing monitoring or alerts.",
    implementation: "The portfolio describes an Arduino Uno WiFi-based system with pill-removal sensing, servo dispensing, and a user interface. Exact medication tray mechanics and alert/monitoring behavior should be sourced from project documentation.",
    validation: "No quantified dispensing, schedule adherence, or reliability test data was identified. Safety-critical dispensing should be validated before real patient use.",
    tools: ["Arduino Uno WiFi", "Servo control", "Sensors", "Medication scheduling", "Alerts"],
  },
  "hand-gesture-controlled-car": {
    category: "Robotics · Wireless Control",
    scope: "A wireless gesture-controlled vehicle using glove-mounted motion sensing, RF command transmission, motor driving, and obstacle sensing.",
    implementation: "Repository architecture separates a smart-glove transmitter from a vehicle receiver. The glove reads accelerometer and health sensors, RF commands are processed at the receiver, dual motors provide motion, and ultrasonic sensing supports obstacle detection and emergency behavior.",
    validation: "Repository and portfolio evidence support the implemented system; consult [Gestures_Controlled_Car](https://github.com/Hossam-Mamdouh/Gestures_Controlled_Car) for hardware and firmware structure.",
    tools: ["Arduino Pro Mini", "Accelerometer", "433 MHz RF", "Motor driver", "Ultrasonic sensing", "GSM"],
    repository: "https://github.com/Hossam-Mamdouh/Gestures_Controlled_Car",
  },
  "automated-solar-panel-cleaner-system": {
    category: "Automation · Renewable Systems",
    scope: "An automated solar-panel cleaning mechanism using coordinated DC/stepper motion and remote control.",
    implementation: "The repository describes Arduino Uno control, IR remote command input, RF communication, variable-speed control, and coordinated motion for the cleaning mechanism. Separate transmitter and receiver hardware/schematics are included.",
    validation: "Refer to [Solar_Panel_Cleaner](https://github.com/Hossam-Mamdouh/Solar_Panel_Cleaner) for schematics and implementation images; cleaning effectiveness and duty-cycle tests should be added from recorded tests.",
    tools: ["Arduino Uno", "IR control", "RF communication", "DC/stepper motion", "Motor driving"],
    repository: "https://github.com/Hossam-Mamdouh/Solar_Panel_Cleaner",
  },
  "smart-irrigation-system": {
    category: "Agriculture · Embedded Automation",
    scope: "A dual-zone automated irrigation controller that monitors soil moisture and operates pump and solenoid-valve outputs.",
    implementation: "The repository architecture uses an Arduino Mega 2560, two analog moisture sensors, configurable thresholds, one pump relay, and two zone valve relays. Serial monitoring provides operating status and analog readings.",
    validation: "Hardware pin assignments and thresholds are documented in [Smart_Irrigation_System](https://github.com/Hossam-Mamdouh/Smart_Irrigation_System); field calibration and pump-flow test records should be added for deployment validation.",
    tools: ["Arduino Mega", "Soil moisture sensors", "Relays", "Solenoid valves", "Pump control"],
    repository: "https://github.com/Hossam-Mamdouh/Smart_Irrigation_System",
  },
  "automated-garage-system": {
    category: "Automation · Embedded Systems",
    scope: "An Arduino Mega garage-door automation and status system with ultrasonic detection, manual control, rain sensing, and indicators.",
    implementation: "The repository implementation uses ultrasonic echo/trigger pins, a servo for door movement, push-button manual control, rain input, buzzer alerts, and red/green status LEDs. Serial monitoring reports distance and system feedback.",
    validation: "Pin assignments and control components are documented in [Automated_Garage_System](https://github.com/Hossam-Mamdouh/Automated_Garage_System). Door travel safety and limit/obstruction tests should be recorded before mechanical deployment.",
    tools: ["Arduino Mega", "Servo", "HC-SR04", "Rain sensor", "Buzzer", "Status LEDs"],
    repository: "https://github.com/Hossam-Mamdouh/Automated_Garage_System",
  },
  "esp32-based-industrial-iot-controller": {
    category: "Industrial IoT · PCB",
    scope: "An ESP32 industrial control PCB for field inputs, analog sensors, relay outputs, isolated communication, USB access, and protected 24 V power.",
    implementation: "The repository describes an ESP32-WROOM-32E board with four digital field inputs, 0–10 V and 4–20 mA analog inputs, six opto-isolated 24 V relay outputs, isolated ADM2587EBRWZ RS-485, USB-C/CP2102N access, and LM2596 24 V-to-5 V conversion.",
    validation: "Repository is hardware design documentation and explicitly does not contain application firmware or a setup guide. Isolation, wiring, protection, grounding, and production ratings require qualified verification.",
    tools: ["ESP32-WROOM-32E", "KiCad", "ADM2587EBRWZ", "LM2596", "RS-485", "Relays", "USB-C"],
    repository: "https://github.com/Hossam-Mamdouh/Industrial_IoT_Controller",
  },
  "microsd-audio-board": {
    category: "Embedded Electronics · PCB",
    scope: "A custom MicroSD audio-playback board for storage and audio output in a compact PCB implementation.",
    implementation: "The MicroSD board is part of the author's custom PCB collection. The portfolio scope describes audio playback/storage and efficient PCB layout; the collection should be used to verify the exact storage interface, audio components, amplification, and board supply before making component-level claims.",
    validation: "A dedicated README was not identified for this board in the GitHub inventory. The PCB collection provides source imagery/design context; schematic, BOM, playback, frequency-response, distortion, and power tests should be added when available.",
    tools: ["MicroSD", "Audio electronics", "PCB design"],
    repository: "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "arduino-uno-with-esp-12e": {
    category: "Embedded Systems · Wireless",
    scope: "An Arduino Uno board interfaced with an ESP-12E module to add wireless communication to embedded applications.",
    implementation: "The project combines an Uno control platform with ESP-12E Wi-Fi connectivity on a custom PCB. The exact UART/power wiring and ESP-12E firmware arrangement should be confirmed against the released board artwork; the ESP-12E should not be assumed to share Uno logic voltage or power margins without schematic verification.",
    validation: "The board is represented in the public PCB collection. Wireless connectivity, UART stability, reset/boot behavior, power margins, and firmware test records should be added from project data.",
    tools: ["Arduino Uno", "ESP-12E", "UART/Wi-Fi", "PCB design"],
    repository: "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "stepper-motor-conveyor-arm": {
    category: "Automation · Motion Control",
    scope: "A conveyor and stepper-motor arm designed for precise object handling or sorting.",
    implementation: "The portfolio system combines mechanical conveyance, a stepper-driven arm, and control logic for object handling or sorting. The public PCB collection may provide hardware context, but exact mechanics, sensor arrangement, stepper-driver selection, homing, and sorting sequence need supporting project documentation.",
    validation: "No dedicated README was identified for this project in the GitHub inventory. Position repeatability, travel limits, throughput, motor current, sensor behavior, and sorting test results should be documented.",
    tools: ["Stepper motor", "Conveyor", "Motion control", "Automation", "PCB design"],
    repository: "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "terminal-tedium": {
    category: "Audio Electronics · PCB",
    scope: "A compact audio mixer/effects board with playback, potentiometer controls, and a custom PCB.",
    implementation: "The portfolio identifies audio playback, analog potentiometer controls, and an effects/mixer PCB. The PCB collection is the available public hardware reference; playback device, signal routing, supply, connector, and effects circuitry should be confirmed from board files or schematics.",
    validation: "No dedicated README was identified. Add schematic/BOM, signal-routing notes, playback tests, noise/distortion measurements, and supply-rail measurements.",
    tools: ["Audio", "Effects", "Potentiometers", "Audio playback", "PCB design"],
    repository: "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "esp32-temperature-controller": {
    category: "Embedded Control · PCB",
    scope: "An ESP32 temperature-control board for climate monitoring and automated output adjustment.",
    implementation: "The project scope combines temperature sensing, ESP32 control logic, and output hardware on a custom PCB represented in the public PCB collection. Sensor type, actuator interface, control algorithm, protection, and safe operating limits require board/schematic verification.",
    validation: "Add sensor accuracy, control stability, setpoint response, hysteresis/PID behavior, actuator-load, and thermal test data rather than assuming room-control performance.",
    tools: ["ESP32", "Temperature sensing", "Control logic", "PCB design"],
    repository: "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "lipo-battery-charger": {
    category: "Power Electronics · PCB",
    scope: "A USB-C 1S Li-Po charging and power-management PCB with 3.3 V regulated output.",
    implementation: "The repository-backed board is named PowerCore 3V3. It uses USB-C 5 V input, MCP73871 charging/system power-path management, DW01A/FS8205A protection, TPS63802 buck-boost regulation, PTC input protection, status LEDs, and JST-PH connectors.",
    validation: "Repository documents prototype/engineering status, approximately 500 mA charge/current targets and 3.3 V intended output. Final thermal, battery, protection, and charging tests should be provided before production use.",
    tools: ["KiCad", "MCP73871", "DW01A", "FS8205A", "TPS63802", "USB-C", "Li-Po"],
    repository: "https://github.com/Hossam-Mamdouh/Li-Po_Battery_Charger",
  },
  "ds3231-rtc-module": {
    category: "Embedded Electronics · PCB",
    scope: "A custom PCB module based on the DS3231 real-time clock for accurate embedded-system timekeeping.",
    implementation: "The module scope includes DS3231 RTC hardware and supporting PCB circuitry. The public PCB collection provides the design reference; battery-backup arrangement, I/O voltage, crystal integration, and connector/interface pins should be confirmed from board files.",
    validation: "Add crystal/RTC accuracy, backup operation, temperature behavior, I2C communication, and interface test records.",
    tools: ["DS3231", "RTC", "I2C", "PCB design"],
    repository: "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
  "5v-to-12v-voltage-booster": {
    category: "Power Electronics · PCB",
    scope: "A 5 V to 12 V DC-DC voltage booster implemented on a custom PCB.",
    implementation: "The project provides 12 V conversion from a 5 V source on a custom PCB represented in the public PCB collection. Converter topology, switching components, output-current capability, protection, and regulation performance need schematic verification.",
    validation: "Add input/output voltage range, load-current capability, ripple, efficiency, startup, short-circuit, and thermal measurements from test records.",
    tools: ["DC-DC conversion", "Power electronics", "PCB design", "5 V input", "12 V output"],
    repository: "https://github.com/Hossam-Mamdouh/PCB_Designes",
  },
};

const projectRecords = {
  "statement-piece": ["Statement Piece", "A fully automated vertical farming unit designed to deliver fresh, harvest-ready crops through integrated growing, environmental monitoring, nutrient control, and an intuitive touchscreen interface.", "Statement_Piece.jpg", "Statement Piece automated agricultural unit", ["Smart Agriculture", "Automation", "IoT"]],
  "compact-harvest-v3": ["Compact Harvest V3", "A compact vertical farming system designed for automated crop cultivation, combining LED lighting, pH and EC monitoring and control, environmental monitoring, and intelligent control to deliver fresh, harvest-ready produce year-round.", "Compact_Harvest_V3.jpg", "Compact Harvest V3 automated agricultural unit", ["Smart Agriculture", "Automation", "IoT"]],
  "harvest-box-v3": ["Harvest Box V3", "A fully automated vertical farming cabinet built to maintain ideal growing conditions in a compact space, using LED lighting, nutrient management, pH and EC monitoring, and environmental control for consistent, fresh, harvest-ready produce throughout the year.", "Harvest_Box_V3.jpg", "Harvest Box V3 automated vertical farming unit", ["Smart Agriculture", "Automation", "IoT"]],
  "harvest-box-v2": ["Harvest Box V2", "An enclosed vertical farming system that automates essential crop-care processes in a compact cabinet, combining LED lighting, nutrient management, pH and EC monitoring, and environmental control to deliver healthy, fresh, harvest-ready produce.", "Harvest_Box_V2.jpg", "Harvest Box V2 automated vertical farming unit", ["Smart Agriculture", "Automation", "IoT"]],
  "compact-harvest-v2": ["Compact Harvest V2", "A compact automated farming system that creates a controlled environment for efficient crop cultivation, combining LED lighting, nutrient management, pH and EC monitoring, and environmental control to support healthy, fresh, harvest-ready produce.", "Compact_Harvest_V2.jpg", "Compact Harvest V2 automated vertical farming unit", ["Smart Agriculture", "Automation", "IoT"]],
  "bloom-line": ["Bloom Line", "A space-efficient indoor farming installation that integrates LED lighting and nutrient management to support healthy plants and continuous, harvest-ready growth.", "Bloom_Line.jpg", "Bloom Line indoor vertical farming installation", ["Smart Agriculture", "Automation", "IoT"]],
  "water-level-monitoring-and-control": ["Water Level Monitoring and Control", "An embedded tank-management system built around an ESP32 and custom control PCB. It measures water depth with an ultrasonic sensor, converts readings into tank level and volume information, provides LCD and LED feedback, supports manual and automatic pump operation, includes buzzer alerts, and connects to Arduino IoT Cloud.", "Water_Level_Indicator.png", "Water Level Monitoring and Control", ["ESP32", "Custom PCB", "Ultrasonic sensing", "Pump control", "LCD/LED indication", "Arduino IoT Cloud"]],
  "iot-based-ecg-monitoring-system": ["IoT-Based ECG Monitoring System", "An embedded, cloud-connected single-channel ECG monitoring prototype using an ESP32 and AD8232-based acquisition front end. It measures ECG signals, detects lead disconnection, provides serial monitoring, and publishes readings to Arduino IoT Cloud.", "ECG_Monitoring_System.png", "IoT-Based ECG Monitoring System", ["ESP32", "AD8232", "ECG acquisition", "Lead-off detection", "Arduino IoT Cloud"]],
  "medication-monitoring-system": ["Medication Monitoring System", "A medication monitoring system for patients and elderly users that combines an Arduino Uno WiFi controller, sensors for pill removal, servo motors for dispensing, and a user interface for monitoring and alerts.", "Medication_Monitoring_System.png", "Medication Monitoring System", ["Medical Electronics", "IoT"]],
  "hand-gesture-controlled-car": ["Hand Gesture Controlled Car", "Combined a glove-mounted accelerometer, Arduino Pro Mini, RF communication, L298N motor driving, and ultrasonic sensing to create a gesture-based assistive control vehicle.", "Hand_Gesture_Controlled_Car.png", "Hand Gesture Controlled Car", ["Arduino Pro Mini", "RF Wireless", "Ultrasonic Sensor"]],
  "automated-solar-panel-cleaner-system": ["Automated Solar Panel Cleaner System", "An automated solar panel cleaning system using an Arduino Uno, DC motors, an L298N motor driver, and IR/RF control to remove dust and debris without manual intervention.", "Solar_Panel_Cleaner.png", "Automated Solar Panel Cleaner System", ["Arduino Uno", "DC Motors", "L298N Motor Driver", "IR Transceiver", "Automation"]],
  "smart-irrigation-system": ["Smart Irrigation System", "An automated irrigation system that monitors real-time soil moisture levels and controls pump and valve operation to reduce water waste and improve irrigation efficiency.", "Smart_Irrigation_System.png", "Smart Irrigation System", ["Automation", "Sensors", "Control Logic"]],
  "automated-garage-system": ["Automated Garage System", "An Arduino Mega garage-door system that uses embedded control and sensors to simplify and automate vehicle parking and retrieval.", "Automated_Garage_System.png", "Automated Garage System", ["Arduino Mega", "Automation", "Embedded Systems"]],
  "esp32-based-industrial-iot-controller": ["ESP32-based Industrial IoT Controller", "Designed an ESP32 controller for remote industrial monitoring and control, with isolated digital and analog inputs, relay outputs, Wi-Fi, isolated RS-485, USB-C, and protected 24 VDC power.", "Industrial_IoT_Controller.png", "ESP32-based Industrial IoT Controller", ["ESP32", "Industrial IoT", "PCB Design"]],
  "microsd-audio-board": ["MicroSD Audio Board", "Designed a MicroSD audio board for high-quality playback and storage, incorporating efficient PCB layout and audio signal processing.", "MicroSD_Audio_Board.png", "MicroSD Audio Board", ["MicroSD", "Audio", "PCB Design"]],
  "arduino-uno-with-esp-12e": ["Arduino Uno with ESP-12E", "Integrated an ESP-12E Wi-Fi module with an Arduino Uno to add wireless communication for IoT applications.", "Arduino_Uno_with_ESP-12E.png", "Arduino Uno with ESP-12E", ["Arduino Uno", "ESP-12E", "PCB Design"]],
  "stepper-motor-conveyor-arm": ["Stepper Motor Conveyor Arm", "Designed a conveyor system with a stepper-motor-driven arm for precise object handling and sorting, incorporating control logic for efficient operation.", "Stepper_Motor_Conveyor_Arm.png", "Stepper Motor Conveyor Arm", ["Stepper Motor", "Conveyor System", "Automation", "PCB Design"]],
  "terminal-tedium": ["Terminal Tedium", "An audio mixer and effects board with audio playback, potentiometer controls, and a custom PCB for compact, efficient operation.", "Terminal_Tedium.png", "Terminal Tedium", ["Audio", "Effects", "PCB Design"]],
  "esp32-temperature-controller": ["ESP32 Temperature Controller", "Developed an ESP32-based temperature controller for precise climate management, featuring real-time monitoring and automated adjustments.", "ESP32_Temperature_Controller.png", "ESP32 Temperature Controller", ["ESP32", "Temperature Control", "PCB Design"]],
  "lipo-battery-charger": ["LiPo Battery Charger", "Designed a LiPo battery charger with efficient charging circuitry, safety features, and a custom PCB for compact and reliable operation.", "LiPo_Battery_Charger.png", "LiPo Battery Charger", ["LiPo Battery", "Charger", "PCB Design"]],
  "ds3231-rtc-module": ["DS3231 RTC Module", "Designed a DS3231 RTC module for accurate timekeeping in embedded systems, featuring a custom PCB for reliable performance.", "DS3231_RTC_Module.png", "DS3231 RTC Module", ["DS3231", "RTC Module", "PCB Design"]],
  "5v-to-12v-voltage-booster": ["5V to 12V Voltage Booster", "Designed a 5 V to 12 V voltage booster with efficient power conversion, safety features, and a custom PCB for reliable operation.", "5V_to_12V_Voltage_Booster.png", "5V to 12V Voltage Booster", ["Voltage Booster", "Power Conversion", "PCB Design"]],
};

const params = new URLSearchParams(window.location.search);
const requestedSlug = params.get("project");

const setText = (id, text) => {
  const element = document.getElementById(id);
  if (element) element.textContent = text;
};

function loadProject() {
  if (!requestedSlug) {
    setText("project-title", "Project not specified");
    setText("project-summary", "Return to the portfolio and select a project.");
    return;
  }

  const normalizedSlug = requestedSlug === "water-level-monitoring-and-control-pcb"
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
    category: cardTags.slice(0, 2).join(" · ") || "Engineering Project",
    scope: portfolioSummary,
    implementation: "The portfolio summary establishes the project scope. Detailed architecture, schematic, firmware, and test documentation should be added from the project source.",
    validation: "No additional public technical evidence was identified in the available GitHub inventory.",
    tools: cardTags,
  };

  setText("project-title", title);
  setText("project-summary", portfolioSummary);
  setText("project-category", details.category);
  setText("project-overview", details.scope);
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
  if (details.repository) {
    repositoryLink.href = details.repository;
    repositoryLink.hidden = false;
  } else {
    repositoryLink.hidden = true;
  }
}

loadProject();
