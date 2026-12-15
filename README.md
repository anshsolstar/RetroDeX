# RetroDex

**A pokedex-Inspired Digital Card Viewer**

> Project Version: V1  
> Device Target: 2 handheld units  
> Development Status: Design and Planning

## 1. Project Overview (AKA what my project is)

RetroDex is a handheld digital card viewer designed to bring a retro-inspired experience to digital collectible cards.
The device uses a touchscreen interface to display digital cards, browse a card collection and navigate between cards using touch gestures.
RetroDex also includes a separate local video player for viewing videos stored on a microSD card.
The project is being designed around the Waveshare ESP32-S3-Touch-LCD-4.3 development board.

## 2. Why I wanted to build it

I want to build retrodex because i love playing pokemon cards since i was 7 year old and the problem i faces everytime was carrying those all cards to my cousin's home and I'd always end up losing or leaving my cards there. so i am making this project to secure your cards by storing them in a memory SDcard and play peacefully without any worries of losing your cards or leaving your cards somewhere and you can also trade cards like the traditional physical card game.

## 3. Is it open source? 
Yea!!! of course, it is open source. Anyone can customize this project. The CAD, the inner functions, the PCB and all stuff (but you have to make your own PCB because I am using a pre-manufactured) and plus I'm making this project with the help of a community called [Hack Club](https://hackclub.com/programs) you can join too and get your project funded if it's an awesome project. And I'll update the Hack Club link from time to time here for you guys to join some cool and new events going around. I'll choose some cool events and programs, and I'll paste the link in that Blue Hack Club link. 

## 4. Project Objectives

This is a fun, PokemonDex style card digital viewer and The device is fully offline without any internet connection and runs fully offline. So, no distraction in this, no scrolls, just an actual fun & play! also this Allow users to browse and navigate through their card collection and Support local video playback without requiring an internet connection and can do wireless card trading between devices in future development.

## 5. Planned Features

### 1. Digital Card Viewer
1. Display digital cards in full-screen mode.
2. Browse one card at a time.
3. Double-tap the left side of the screen to move to the next card.
4. Double-tap the right side of the screen to move to the previous card.
5. Swipe down to reveal the Previous and Next control bar.
6. Swipe up or tap outside the control bar to hide it.
7. Use the Previous and Next controls to navigate between cards.

### 2. Local Video Player
1. Store 3–4 video files locally on a microSD card.
2. Play videos without requiring an internet connection.
3. Provide touchscreen playback controls:
4. Play / Pause
5. Video progress bar and seeking
6. Volume control (if audio hardware is included)
7. Stop playback when a video reaches the end.

### 3. Touchscreen Interface
1. Provide a touchscreen-based interface for navigating RetroDex.
2. Keep the card viewer and video player as separate sections.
3. Make navigation simple and easy to use.
4. Design the interface for the display's 800 × 480 resolution.

## Future Features

### 1. Bluetooth Card Trading
1. Explore Bluetooth Low Energy (BLE) communication between two RetroDex devices.
2. Allow users to exchange digital cards between devices.

### 2. Improved Card Management
1. Add more card collections and categories.
2. Explore options for organizing and managing cards.

### 3. Interface Improvements
1. Improve animations and transitions.
2. Add more visual customization options.
3. Refine the overall user experience.

### 4. Additional Entertainment Features
1. Explore more offline entertainment features.
2. Consider additional media options based on hardware capabilities.

## 6. Hardware Components

The proposed V1 hardware is based on:

1. Waveshare ESP32-S3-Touch-LCD-4.3 development board.
2. 4.3-inch 800 × 480 touchscreen.
3. 3.7V LiPo battery.
4. microSD card for local storage.
5. Custom 3D-printed enclosure.

See [BOM.md](https://github.com/anshsolstar/RetroDeX/blob/main/bom.md) for the component list, quantities, estimated prices and supplier references with notes. 
See the same BOM in [BOM.csv](https://github.com/anshsolstar/RetroDeX/blob/main/BOM.csv) for the component list, quantities, estimated prices, supplier references and grand total.

## 7. User Interaction Flow

```mermaid
flowchart TD
    A([Open RetroDex]) --> B[Collection Screen]
    B --> C{Choose a section}

    C -->|Browse Cards| D[Select a Card]
    C -->|Video Player| V[Open Video Player]

    D --> E[Full-Screen Card Viewer]
    E --> F{User Action}

    F -->|Double-Tap Left| G[Display Next Card]
    F -->|Double-Tap Right| H[Display Previous Card]
    F -->|Swipe Down| I[Show Control Bar]
    F -->|Back to Collection| B

    G --> E
    H --> E

    I --> J{Select Control}
    J -->|Next| G
    J -->|Previous| H
    J -->|Hide Controls| E

    E -->|Swipe Up or Tap Outside| E

    V --> K[Browse Stored Videos]
    K --> L[Select a Video]
    L --> M[Video Playback Screen]

    M --> N{Playback Controls}
    N -->|Play / Pause| M
    N -->|Seek Progress Bar| M
    N -->|Back to Videos| K

    M --> O[Video Ends]
    O --> P[Playback Stops]
    P --> K

    K -->|Back to Collection| B
```

## 8. Hardware Architecture

<img width="812" height="502" alt="Untitled Diagram drawio (1)" src="https://github.com/user-attachments/assets/4719ea1d-6294-4ce9-a8e6-7715a6566ebc" />

```mermaid
flowchart TD
    A[3.7V LiPo Battery] --> B[Waveshare ESP32-S3 Board]
    C[microSD Card] --> B
    B --> D[4.3-inch LCD Display]
    E[Touch Input] --> B
    B --> F[Card Viewer]
    B --> G[Local Video Player]
    C --> H[Stored Card Images & Videos]
```

## 9. Software Interface Design

<img width="2048" height="1608" alt="UI interface of Retrodex" src="https://github.com/user-attachments/assets/92f8fad8-3f98-4b09-bfe7-573c86e2d1d6" />

## 10. Development Status

RetroDex is currently in the design and planning stage.

The bill of materials and initial user interaction flow have been prepared. Hardware assembly, software implementation and physical testing are yet to be completed.

## 11. Future Improvements

In the upcoming days in the between of making the hardware in my hands, I will make Wireless card trading between RetroDex devices using Bluetooth Low Energy (BLE) and Additional card management features and then Further interface improvements and functionality.

## 12. CAD source links

1. full CAD link- [VIEW](https://cad.onshape.com/documents/157d3e47d567223486efaf45/w/a8c5de9328f3039887dcf3d5/e/c5f6de800c48467c52169798?renderMode=0&uiState=6b14261218ca37e548b7d787)
2. top case link- [VIEW](https://cad.onshape.com/documents/157d3e47d567223486efaf45/w/a8c5de9328f3039887dcf3d5/e/d53945fe8b7b27716ea2c888?renderMode=0&uiState=6b14267b18ca37e548b7d89b)
3. bottom case link- [VIEW](https://cad.onshape.com/documents/157d3e47d567223486efaf45/w/a8c5de9328f3039887dcf3d5/e/c5f97a8a19d151bcfe92491e?renderMode=0&uiState=6b1426bb18ca37e548b7d931)
4. waveshare board link- [VIEW](https://cad.onshape.com/documents/157d3e47d567223486efaf45/w/a8c5de9328f3039887dcf3d5/e/ade94a89074d345da01b0b75?renderMode=0&uiState=6b14273a18ca37e548b7db7b)
5. button link- [VIEW](https://cad.onshape.com/documents/157d3e47d567223486efaf45/w/a8c5de9328f3039887dcf3d5/e/17208b7180bcdab762e979a4?renderMode=0&uiState=6b1428d618ca37e548b7f0b6)

see this also in [VIEW CAD links](https://github.com/anshsolstar/RetroDeX/blob/main/CAD/SourceCADlink.md) 
and see the screenshots of CAD here: [VIEW CAD screenshots](https://github.com/anshsolstar/RetroDeX/blob/main/CAD/CAD%20model%20screenshots.md)

## 13. Mechanical Assembly & Fastening

The enclosure CAD design currently represents the proposed housing and component layout. The M2.5 screws and nuts listed in the BOM are intended to be used for securing the enclosure during assembly.

However, the screw mounting points and nut-retention mechanism are still under development and have not yet been finalized or tested. The initial prototype will be used to test component fitment and enclosure assembly, after which the fastening mechanism will be refined.

The current CAD design and BOM therefore represent the proposed design, rather than a fully validated mechanical assembly.

## 14. PCB Design

like RetroDex does not use a custom-designed PCB The project uses a commercially available Waveshare ESP32-S3-Touch-LCD-4.3 development board. Since the PCB is manufacturer designed and I did not create or modify its PCB layout, custom PCB source files are not part of this project.
