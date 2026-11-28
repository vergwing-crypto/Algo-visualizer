# Algorithm Visualizer

An interactive visualizer of sorting algorithms created to demonstrate the work of data structures and algorithms in real time. The project is written with a focus on clean architecture, productivity and modern UI.

Demo: https://algoritmvisualizer.netlify.app/  

## Opportunities

Real-time visualization: **Observe the operation of algorithms at adjustable speed.
Three sorting algorithms:** 
  - Bubble Sort
  - Selection Sort
  - Quick Sort
Real-time statistics:** Calculating the number of comparisons and permutations to analyze the time complexity $O(N2)$ vs $O(N \log N)$.
Flexible control:** Change the size of the array (10-100 elements) and the animation speed "on the fly".
Safely cancel:** Ability to interrupt the execution of the algorithm at any time without hanging.
Adaptive design:** Correct display on mobile devices and desktops.

<img width="1121" height="598" alt="изображение" src="https://github.com/user-attachments/assets/effa4caf-b75a-41e5-acb1-1f2855d6d3ef" />

## Technological Stack
- **Frontend:** React 18, TypeScript
- **Assembly:** Vite
- **Stylization:** Tailwind CSS
- **Architecture:** Separation of algorithm logic and UI components (Custom Hooks / Callbacks)

## Architecture of the project

The project is built on the principles of pure architecture:
- `src/components/algorithms/` — isolated business logic sorting (not dependent on React).
- `src/components/` — reused UI components (`Bar`, `ControlPanel`, `Stats`).
- `src/types/` — strict typing of contracts between algorithms and interface.

## How to run locally

Clone the repository:
   ```bash
   git clone https://github.com/ВАШ_НИК/algo-visualizer.git
