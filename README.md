# Calendar View Component# Calendar View Component# React + TypeScript + Vite



A modern, accessible calendar component built with React, TypeScript, and Tailwind CSS. Features month and week views, event management, keyboard navigation, and smooth animations.



## 🚀 Live StorybookA modern, accessible calendar component built with React, TypeScript, and Tailwind CSS. Features month and week views, event management, keyboard navigation, and smooth animations.This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.



**[View Live Storybook](https://69007860adb5eadd19494968-mgtflbvzdn.chromatic.com/)**



## 📦 Installation## 🚀 Live StorybookCurrently, two official plugins are available:



```bash

# Clone the repository

git clone https://github.com/deepanshubhalia/calendar-view-deepanshu.git[Storybook Deployment URL - To be added after deployment]- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh

cd calendar-view-deepanshu

- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# Install dependencies

npm install## 📦 Installation



# Run development server## React Compiler

npm run dev

```bash

# Run Storybook

npm run storybook# Clone the repositoryThe React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

```

git clone <your-repo-url>

## 🏗️ Architecture

cd calendar-view-deepanshu## Expanding the ESLint configuration

This calendar component follows a modular architecture with clear separation of concerns:



```

src/# Install dependenciesIf you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

├── components/

│   └── Calendar/npm install

│       ├── CalendarView.tsx      # Main container with view toggle

│       ├── MonthView.tsx          # 6×7 grid for month display```js

│       ├── WeekView.tsx           # 7×24 grid for week display

│       ├── CalendarCell.tsx       # Individual date cell (memoized)# Run development serverexport default defineConfig([

│       └── EventModal.tsx         # Event creation/editing modal

├── hooks/npm run dev  globalIgnores(['dist']),

│   └── useEventManager.ts         # Event state management hook

├── utils/  {

│   └── date.utils.ts              # Date manipulation utilities

└── styles/# Run Storybook    files: ['**/*.{ts,tsx}'],

    └── index.css                  # Global styles + Tailwind

```npm run storybook    extends: [



**Key Design Decisions:**```      // Other configs...

- **Component Composition**: Small, reusable components following single responsibility principle

- **Custom Hooks**: Event management logic separated into `useEventManager` hook

- **Performance**: React.memo on CalendarCell, useCallback for handlers

- **Accessibility**: ARIA labels, keyboard navigation (Enter/Space), focus-visible states## 🏗️ Architecture      // Remove tseslint.configs.recommended and replace with this

- **Type Safety**: Full TypeScript coverage with strict mode enabled

      tseslint.configs.recommendedTypeChecked,

## ✨ Features

This calendar component follows a modular architecture with clear separation of concerns:      // Alternatively, use this for stricter rules

- [x] **Month View** - 6×7 grid showing complete weeks

- [x] **Week View** - 7-day × 24-hour hourly planner      tseslint.configs.strictTypeChecked,

- [x] **View Toggle** - Seamless switch between Month and Week views

- [x] **Event Management** - Create, view, and count events per date```      // Optionally, add this for stylistic rules

- [x] **Event Modal** - Smooth animated modal with Framer Motion

- [x] **Keyboard Accessibility** - Full keyboard navigation supportsrc/      tseslint.configs.stylisticTypeChecked,

- [x] **Focus Indicators** - Clear visual feedback for keyboard users

- [x] **Responsive Design** - Works on desktop and mobile devices├── components/

- [x] **Today Highlighting** - Current date prominently displayed

- [x] **Event Badges** - Visual indicators showing event count per date│   └── Calendar/      // Other configs...

- [x] **Date Navigation** - Prev/Next/Today buttons

- [x] **Performance Optimized** - Memoization and callback optimization│       ├── CalendarView.tsx      # Main container with view toggle    ],



## 📚 Storybook Stories│       ├── MonthView.tsx          # 6×7 grid for month display    languageOptions: {



### Components/CalendarView│       ├── WeekView.tsx           # 7×24 grid for week display      parserOptions: {

1. **Default** - Standard month view with event functionality

2. **WeekViewMode** - Demonstrates week view with hourly slots│       ├── CalendarCell.tsx       # Individual date cell (memoized)        project: ['./tsconfig.node.json', './tsconfig.app.json'],

3. **Empty** - Clean state without any events

│       └── EventModal.tsx         # Event creation/editing modal        tsconfigRootDir: import.meta.dirname,

All stories are interactive and demonstrate:

- Month/Week view toggling├── hooks/      },

- Event creation workflow

- Keyboard navigation│   └── useEventManager.ts         # Event state management hook      // other options...

- Responsive behavior

- Animation states├── utils/    },



## 🛠️ Technologies│   └── date.utils.ts              # Date manipulation utilities  },



- **React 19** - UI library with modern hooks└── styles/])

- **TypeScript** - Type-safe development

- **Vite** - Fast build tool and dev server    └── index.css                  # Global styles + Tailwind```

- **Tailwind CSS** - Utility-first styling

- **Storybook 9** - Component documentation and testing```

- **Framer Motion** - Smooth animations

- **date-fns** - Date manipulation utilitiesYou can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

- **clsx** - Conditional className management

- **Chromatic** - Storybook hosting and visual testing**Key Design Decisions:**



## 🎨 Accessibility Features- **Component Composition**: Small, reusable components following single responsibility principle```js



- ♿ **Keyboard Navigation** - Tab through dates, Enter/Space to select- **Custom Hooks**: Event management logic separated into `useEventManager` hook// eslint.config.js

- 👁️ **Focus Indicators** - Clear outline for keyboard users

- 🏷️ **ARIA Labels** - Screen reader friendly- **Performance**: React.memo on CalendarCell, useCallback for handlersimport reactX from 'eslint-plugin-react-x'

- ⌨️ **Keyboard Shortcuts** - Escape to close modal

- 🎯 **Focus Management** - Proper focus trapping in modal- **Accessibility**: ARIA labels, keyboard navigation (Enter/Space), focus-visible statesimport reactDom from 'eslint-plugin-react-dom'



## 🚀 Performance Optimizations- **Type Safety**: Full TypeScript coverage with strict mode enabled



- **React.memo** - Prevents unnecessary CalendarCell re-rendersexport default defineConfig([

- **useCallback** - Memoized event handlers

- **Code Splitting** - Lazy loading where applicable## ✨ Features  globalIgnores(['dist']),

- **Optimized Bundle** - Tree-shaking with Vite

  {

## 📝 Component API

- [x] **Month View** - 6×7 grid showing complete weeks    files: ['**/*.{ts,tsx}'],

### CalendarView

Main calendar component with no required props.- [x] **Week View** - 7-day × 24-hour hourly planner    extends: [



### MonthView- [x] **View Toggle** - Seamless switch between Month and Week views      // Other configs...

```typescript

interface MonthViewProps {- [x] **Event Management** - Create, view, and count events per date      // Enable lint rules for React

  date: Date;

  onDateClick: (date: Date) => void;- [x] **Event Modal** - Smooth animated modal with Framer Motion      reactX.configs['recommended-typescript'],

  getEventCount: (date: Date) => number;

}- [x] **Keyboard Accessibility** - Full keyboard navigation support      // Enable lint rules for React DOM

```

- [x] **Focus Indicators** - Clear visual feedback for keyboard users      reactDom.configs.recommended,

### WeekView

```typescript- [x] **Responsive Design** - Works on desktop and mobile devices    ],

interface WeekViewProps {

  referenceDate: Date;- [x] **Today Highlighting** - Current date prominently displayed    languageOptions: {

}

```- [x] **Event Badges** - Visual indicators showing event count per date      parserOptions: {



### EventModal- [x] **Date Navigation** - Prev/Next/Today buttons        project: ['./tsconfig.node.json', './tsconfig.app.json'],

```typescript

interface EventModalProps {- [x] **Performance Optimized** - Memoization and callback optimization        tsconfigRootDir: import.meta.dirname,

  isOpen: boolean;

  onClose: () => void;      },

  onSave: (event: EventData) => void;

  defaultData?: EventData;## 📚 Storybook Stories      // other options...

}

```    },



## 🧪 Testing### Components/CalendarView  },



Run Storybook for interactive component testing:1. **Default** - Standard month view with event functionality])

```bash

npm run storybook2. **WeekViewMode** - Demonstrates week view with hourly slots```

```

3. **Empty** - Clean state without any events

## 🏗️ Build

All stories are interactive and demonstrate:

```bash- Month/Week view toggling

# Build for production- Event creation workflow

npm run build- Keyboard navigation

- Responsive behavior

# Build Storybook- Animation states

npm run build-storybook

## 🛠️ Technologies

# Deploy to Chromatic

npm run chromatic- **React 19** - UI library with modern hooks

```- **TypeScript** - Type-safe development

- **Vite** - Fast build tool and dev server

## 👨‍💻 Author- **Tailwind CSS** - Utility-first styling

- **Storybook 9** - Component documentation and testing

**Deepanshu Bhalia**- **Framer Motion** - Smooth animations

- **date-fns** - Date manipulation utilities

## 📄 License- **clsx** - Conditional className management



MIT## 🎨 Accessibility Features



## 🙏 Acknowledgments- ♿ **Keyboard Navigation** - Tab through dates, Enter/Space to select

- 👁️ **Focus Indicators** - Clear outline for keyboard users

- Assignment requirements from IIT Delhi- 🏷️ **ARIA Labels** - Screen reader friendly

- Storybook community for excellent documentation- ⌨️ **Keyboard Shortcuts** - Escape to close modal

- Tailwind CSS for utility-first styling approach- 🎯 **Focus Management** - Proper focus trapping in modal

- Chromatic for seamless Storybook hosting

## 🚀 Performance Optimizations

- **React.memo** - Prevents unnecessary CalendarCell re-renders
- **useCallback** - Memoized event handlers
- **Code Splitting** - Lazy loading where applicable
- **Optimized Bundle** - Tree-shaking with Vite

## 📝 Component API

### CalendarView
Main calendar component with no required props.

### MonthView
```typescript
interface MonthViewProps {
  date: Date;
  onDateClick: (date: Date) => void;
  getEventCount: (date: Date) => number;
}
```

### WeekView
```typescript
interface WeekViewProps {
  referenceDate: Date;
}
```

### EventModal
```typescript
interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: EventData) => void;
  defaultData?: EventData;
}
```

## 🧪 Testing

Run Storybook for interactive component testing:
```bash
npm run storybook
```

## 🏗️ Build

```bash
# Build for production
npm run build

# Build Storybook
npm run build-storybook
```

## 👨‍💻 Author

**Deepanshu Bhalia**

## 📄 License

MIT

## 🙏 Acknowledgments

- Assignment requirements from IIT Delhi
- Storybook community for excellent documentation
- Tailwind CSS for utility-first styling approach
