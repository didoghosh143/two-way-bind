<h1 align="center">Two-Way Binding Contact List</h1>

<p align="center">
  A small React contact-list project built to understand controlled inputs, state updates, list rendering, deletion, and localStorage persistence.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white">
  <img alt="Concept" src="https://img.shields.io/badge/Concept-Two_Way_Binding-00B894?style=for-the-badge">
</p>

---

## Preview

<p align="center">
  <img src="./docs/assets/contact-list-ui.png" alt="Two-way binding contact list UI preview" width="720">
</p>

## About This Project

This is a small concept project, but it carries a big learning purpose. The goal is not to build a large contact-management application. The goal is to clearly understand how React can create a two-way binding experience through controlled form fields.

In this project, each input is connected with React state:

- When the user types, `onChange` updates state.
- When state changes, the input `value` updates automatically.
- On submit, the current state becomes a contact card.
- The contact list is saved in `localStorage`, so data stays after refresh.

That simple loop is the heart of the project.

## Features

| Feature | What it demonstrates |
| --- | --- |
| Controlled name input | `value` and `onChange` working together |
| Controlled phone input | Form state management |
| Optional image URL input | Dynamic avatar rendering |
| Submit handler | Preventing reload and creating new data |
| Contact cards | Rendering arrays with `map()` |
| Delete action | Updating state with `filter()` |
| Random card colors | Small UI variation per contact |
| localStorage support | Persisting data in the browser |

## Two-Way Binding Flow

```mermaid
flowchart LR
  User["User types in input"] --> Event["onChange event"]
  Event --> Setter["setState updater"]
  Setter --> State["React state"]
  State --> Value["Input value prop"]
  Value --> UI["Updated UI"]
  UI --> User
```

## Submit And Render Flow

```mermaid
sequenceDiagram
  participant User
  participant Form
  participant State
  participant Storage as localStorage
  participant CardList

  User->>Form: Enters name, phone, image URL
  Form->>State: Updates title, pnNo, imgUrl
  User->>Form: Clicks Submit
  Form->>State: Adds new contact object
  State->>Storage: Saves all-users
  State->>CardList: Re-renders contact cards
  CardList-->>User: Shows new contact card
```

## Component Structure

```mermaid
flowchart TD
  Root["main.jsx"] --> App["App.jsx"]
  App --> Form["Controlled contact form"]
  App --> State["useState: title, pnNo, imgUrl, allUser"]
  App --> Storage["localStorage: all-users"]
  App --> Card["components/card.jsx"]
  Card --> Avatar["Profile image"]
  Card --> Details["Name and phone"]
  Card --> Actions["Call and delete icons"]
```

## State Model

```mermaid
classDiagram
  class Contact {
    number id
    string title
    string pnNo
    string imgUrl
    string color
  }

  class AppState {
    string title
    string pnNo
    string imgUrl
    Contact[] allUser
  }

  AppState --> Contact
```

## Folder Structure

```text
two-way-bind/
|-- docs/
|   `-- assets/
|       `-- contact-list-ui.png
|-- public/
|   |-- favicon.svg
|   `-- icons.svg
|-- src/
|   |-- assets/
|   |   |-- call.png
|   |   `-- delete.png
|   |-- components/
|   |   `-- card.jsx
|   |-- App.css
|   |-- App.jsx
|   |-- index.css
|   |-- main.jsx
|   `-- Readme.md
|-- .gitignore
|-- eslint.config.js
|-- index.html
|-- package-lock.json
|-- package.json
|-- README.md
`-- vite.config.js
```

## Tech Stack

| Tool | Purpose |
| --- | --- |
| React | Building the UI with components and state |
| Vite | Fast local development and production build |
| Tailwind CSS | Utility classes for layout and styling |
| JavaScript | App logic and event handling |
| localStorage | Browser-side persistence |

## Getting Started

Clone the project and install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

## Key Learning Points

- React inputs become predictable when they are controlled by state.
- `useState` lets the UI remember form values.
- `onChange` is the bridge between typing and state updates.
- `map()` converts saved contact data into UI cards.
- `filter()` removes one contact without mutating the original array.
- `localStorage` adds persistence without needing a backend.

## Project Status

This project is intentionally small and concept-focused. It is a hands-on learning build made to understand two-way binding behavior in React, not a full production contact app. The effort is in making the core idea clear, visible, and working end to end.
