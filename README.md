# Calendar View Component# React + TypeScript + Vite



A modern, accessible calendar component built with React, TypeScript, and Tailwind CSS. Features month and week views, event management, keyboard navigation, and smooth animations.This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.



## 🚀 Live StorybookCurrently, two official plugins are available:



[Storybook Deployment URL - To be added after deployment]- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh

- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## 📦 Installation

## React Compiler

```bash

# Clone the repositoryThe React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

git clone <your-repo-url>

cd calendar-view-deepanshu## Expanding the ESLint configuration



# Install dependenciesIf you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

npm install

```js

# Run development serverexport default defineConfig([

npm run dev  globalIgnores(['dist']),

  {

# Run Storybook    files: ['**/*.{ts,tsx}'],

npm run storybook    extends: [

```      // Other configs...



## 🏗️ Architecture      // Remove tseslint.configs.recommended and replace with this

      tseslint.configs.recommendedTypeChecked,

This calendar component follows a modular architecture with clear separation of concerns:      // Alternatively, use this for stricter rules

      tseslint.configs.strictTypeChecked,

```      // Optionally, add this for stylistic rules

src/      tseslint.configs.stylisticTypeChecked,

├── components/

│   └── Calendar/      // Other configs...

│       ├── CalendarView.tsx      # Main container with view toggle    ],

│       ├── MonthView.tsx          # 6×7 grid for month display    languageOptions: {

│       ├── WeekView.tsx           # 7×24 grid for week display      parserOptions: {

│       ├── CalendarCell.tsx       # Individual date cell (memoized)        project: ['./tsconfig.node.json', './tsconfig.app.json'],

│       └── EventModal.tsx         # Event creation/editing modal        tsconfigRootDir: import.meta.dirname,

├── hooks/      },

│   └── useEventManager.ts         # Event state management hook      // other options...

├── utils/    },

│   └── date.utils.ts              # Date manipulation utilities  },

└── styles/])

    └── index.css                  # Global styles + Tailwind```

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

**Key Design Decisions:**

- **Component Composition**: Small, reusable components following single responsibility principle```js

- **Custom Hooks**: Event management logic separated into `useEventManager` hook// eslint.config.js

- **Performance**: React.memo on CalendarCell, useCallback for handlersimport reactX from 'eslint-plugin-react-x'

- **Accessibility**: ARIA labels, keyboard navigation (Enter/Space), focus-visible statesimport reactDom from 'eslint-plugin-react-dom'

- **Type Safety**: Full TypeScript coverage with strict mode enabled

export default defineConfig([

## ✨ Features  globalIgnores(['dist']),

  {

- [x] **Month View** - 6×7 grid showing complete weeks    files: ['**/*.{ts,tsx}'],

- [x] **Week View** - 7-day × 24-hour hourly planner    extends: [

- [x] **View Toggle** - Seamless switch between Month and Week views      // Other configs...

- [x] **Event Management** - Create, view, and count events per date      // Enable lint rules for React

- [x] **Event Modal** - Smooth animated modal with Framer Motion      reactX.configs['recommended-typescript'],

- [x] **Keyboard Accessibility** - Full keyboard navigation support      // Enable lint rules for React DOM

- [x] **Focus Indicators** - Clear visual feedback for keyboard users      reactDom.configs.recommended,

- [x] **Responsive Design** - Works on desktop and mobile devices    ],

- [x] **Today Highlighting** - Current date prominently displayed    languageOptions: {

- [x] **Event Badges** - Visual indicators showing event count per date      parserOptions: {

- [x] **Date Navigation** - Prev/Next/Today buttons        project: ['./tsconfig.node.json', './tsconfig.app.json'],

- [x] **Performance Optimized** - Memoization and callback optimization        tsconfigRootDir: import.meta.dirname,

      },

## 📚 Storybook Stories      // other options...

    },

### Components/CalendarView  },

1. **Default** - Standard month view with event functionality])

2. **WeekViewMode** - Demonstrates week view with hourly slots```

3. **Empty** - Clean state without any events

All stories are interactive and demonstrate:
- Month/Week view toggling
- Event creation workflow
- Keyboard navigation
- Responsive behavior
- Animation states

## 🛠️ Technologies

- **React 19** - UI library with modern hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Storybook 9** - Component documentation and testing
- **Framer Motion** - Smooth animations
- **date-fns** - Date manipulation utilities
- **clsx** - Conditional className management

## 🎨 Accessibility Features

- ♿ **Keyboard Navigation** - Tab through dates, Enter/Space to select
- 👁️ **Focus Indicators** - Clear outline for keyboard users
- 🏷️ **ARIA Labels** - Screen reader friendly
- ⌨️ **Keyboard Shortcuts** - Escape to close modal
- 🎯 **Focus Management** - Proper focus trapping in modal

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
