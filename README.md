# React Component Library - Learnathon Project ⚛️

This repository showcases my solo journey into learning React by building a flexible, reusable UI component library. This project was developed as part of a **Learnathon** challenge to master the fundamentals of modern web development.

## 🚀 Project Overview

The goal of this project was to move beyond basic "Hello World" apps and build production-ready UI components that are scalable, maintainable, and aesthetically pleasing. I focused on creating a design system where components can be easily customized via props.
![alt text](image.png)

## 🎨 Components Built

I implemented a variety of essential UI elements, each with multiple variants:

### 1. **Badges**

- **Shapes**: Square and Pill (rounded).
- **Colors**: 8 dynamic color variants (Gray, Red, Yellow, Green, Blue, Indigo, Purple, Pink).
- **Usage**: Used for status indicators or tags.

### 2. **Testimonials**

- **Responsive Design**: A distinct layout for Desktop (horizontal) and Mobile (vertical).
- **Features**: Includes image handling, overlap effects, and rich typography.

### 3. **Tooltips**

- **Themes**: **Dark Mode** (bold/contrast) and **Light Mode** (subtle/pastel).
- **Design**: Custom CSS polygons for the tooltip "arrow" pointers.
- **Interactivity**: Dynamic placement and color-coded icons (using CSS filters for SVGs).

### 4. **Popups / Toasts**

- **Types**: Success, Warning, Error, and Information.
- **Design**: Fixed-dimension notification cards with iconic visual cues and semantic coloring.

![alt text](image-1.png)

## 🧠 Key Learnings

Throughout this project, I gained hands-on experience with:

- **React Fundamentals**: Understanding JSX, Component structure, and the Props system.
- **Reusability**: Refactoring generic code into single, robust components that accept configurations (e.g., `<Badge shape="pill" color="red" />`).
- **Dynamic Styling**: Using the `classnames` library to conditionally apply CSS classes based on state and props.
- **CSS Architecture**:
  - Implementation of **CSS Variables** (`:root`) to maintain a consistent color palette and ensure **DRY (Don't Repeat Yourself)** code.
  - Complex positioning (Absolute/Relative) for overlays like Tooltip arrows and Testimonial images.
- **Asset Management**: integrating images and icons effectively within React components.

## 🛠️ Tech Stack

- **React 18**
- **Vite** (Build Tool)
- **CSS3** (Custom properties & Flexbox)
- **Classnames** (Utility for conditional classes)
- **React Icons**

## 💻 How to Run

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

---

_Built by Aryan Bhargav_
