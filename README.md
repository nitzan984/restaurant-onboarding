# Restaurant Onboarding System

A modern, multi-step restaurant onboarding platform with profile management, eco-feature tracking, and an advanced filtering system. Built with React 19, TypeScript, Redux Toolkit, Tailwind CSS, and shadcn/ui components.

## 🌟 Features

### Multi-Step Onboarding Form
- **Step 1: Contact Information**
  - Restaurant name (required)
  - Phone number with validation (required)
  - WhatsApp number (optional)
  - Email address (optional)
  - Real-time validation using Zod schemas
  - Accessible form labels with proper error states

- **Step 2: Profile Setup**
  - Logo/storefront photo upload with preview
  - Service type selection (dine-in, delivery, catering)
  - Eco-friendly features multi-select:
    - Bicycle delivery
    - Biodegradable straws
    - Reusable utensils
    - Compostable containers
    - No single-use plastics
  - Real-time eco score calculation (0-5)
  - Interactive checkboxes with proper accessibility

- **Step 3: Confirmation**
  - Review all entered information
  - Edit capability to go back to previous steps
  - Final submission

### Restaurant Directory
- **Responsive Grid Layout**
  - 1 column on mobile
  - 2 columns on tablet
  - 3-4 columns on desktop
  - Beautiful shadcn/ui card-based design with hover effects

- **Advanced Filtering**
  - Filter by service types
  - Filter by individual eco features
  - Minimum eco score threshold
  - Multiple filters can be combined
  - Visual filter controls with clear/reset functionality

- **Sorting Options**
  - Sort by eco score (default, descending)
  - Sort by restaurant name (alphabetical)
  - Sort by date added

- **Restaurant Cards Display**
  - Full-width header image with gradient placeholder
  - Restaurant name with proper typography
  - Service type badges
  - Eco score with visual leaf indicator
  - Preview of up to 3 eco features
  - Smooth hover animations and transitions

### Internationalization (i18n)
- **Language Toggle**: Easy switching between English and Spanish
- **Complete Translation Coverage**:
  - All UI labels and buttons
  - Form validation messages
  - Feature names and descriptions
  - Grid filters and sorting options
- **Persistent Language Selection**

## 🏗️ Architecture & Extensibility

### Design Philosophy
The codebase is architected with **extensibility as a core principle**. Adding new feature categories (e.g., accessibility, nutrition) requires minimal changes:

#### Adding New Feature Categories

1. **Type System** (`src/types/restaurant.ts`):
```typescript
// Add new feature type
export type AccessibilityFeature = 
  | 'wheelchairAccessible'
  | 'brailleMenus'
  | 'signLanguageStaff';

// Extend Restaurant interface
export interface Restaurant {
  // ... existing fields
  accessibilityFeatures?: AccessibilityFeature[];
}
```

2. **Validation Schema** (`src/types/form.ts`):
```typescript
export const profileInfoSchema = z.object({
  // ... existing fields
  accessibilityFeatures: z.array(z.enum([...])),
});
```

3. **Utility Functions** (`src/utils/restaurant.ts`):
```typescript
export function calculateAccessibilityScore(features: AccessibilityFeature[]): number {
  return features.length;
}
```

4. **Translation Files** (`src/i18n/locales/*.json`):
```json
{
  "accessibilityFeatures": {
    "wheelchairAccessible": "Wheelchair Accessible",
    ...
  }
}
```

5. **UI Components**: Update `ProfileSetupStep.tsx` to include the new feature section following the same pattern as eco features.

### Technology Stack

- **Frontend Framework**: React 19.1.1 with TypeScript 5.9.3
- **Build Tool**: Vite 7.1.7
- **State Management**: Redux Toolkit 2.9.2
- **Form Management**: React Hook Form 7.65.0 + Zod 4.1.12 validation
- **UI Components**: shadcn/ui with Radix UI primitives
  - Button, Card, Checkbox, Input components
  - Consistent design system with theme support
  - Accessible components out of the box
- **Styling**: Tailwind CSS 3.4.18 with tailwindcss-animate
- **Utilities**: 
  - clsx + tailwind-merge for conditional classes
  - class-variance-authority for component variants
- **Icons**: Lucide React 0.548.0
- **Internationalization**: i18next 25.6.0 + react-i18next 16.2.1

### Key Architecture Decisions

#### shadcn/ui Integration
The project uses shadcn/ui for all UI components, providing:
- **Consistency**: All components follow the same design language
- **Accessibility**: Built on Radix UI primitives with ARIA support
- **Customization**: Components are copied into your project, fully customizable
- **Type Safety**: Full TypeScript support with proper typing
- **Theme Support**: Uses CSS variables for theming (can be extended for dark mode)

#### Component Organization
- **`/components/ui/`**: shadcn/ui components (Button, Card, Input, Checkbox, Badge)
- **`/components/form/`**: Custom form components (FileUpload)
- **`/components/grid/`**: Restaurant grid-specific components
- **`/pages/`**: Page-level components with business logic

#### State Management Pattern
- **Custom Event-Based Routing**: Lightweight navigation without React Router
  - Uses CustomEvents for navigation between onboarding and grid views
  - Simple `navigateTo()` utility function
  - App.tsx listens to navigation events and updates view state
- **Redux Toolkit**: Centralized state for onboarding form and restaurant list
- **React Hook Form**: Local form state with Zod validation

### Project Structure

```
src/
├── app/
│   └── store.ts                 # Redux store configuration
├── features/
│   └── onboarding/
│       └── onboardingSlice.ts   # Onboarding state management
├── components/
│   ├── form/                    # Custom form components
│   │   ├── FileUpload.tsx       # File upload with preview
│   │   └── index.ts
│   ├── grid/                    # Restaurant grid components
│   │   ├── RestaurantCard.tsx   # Individual restaurant card
│   │   ├── RestaurantGrid.tsx   # Grid container
│   │   ├── FilterControls.tsx   # Filter and sort UI
│   │   └── index.ts
│   └── ui/                      # shadcn/ui components
│       ├── button.tsx           # Button with variants
│       ├── Card.tsx             # Card, CardHeader, CardTitle, etc.
│       ├── checkbox.tsx         # Accessible checkbox (Radix)
│       ├── input.tsx            # Text input
│       ├── Badge.tsx            # Badge component (custom)
│       ├── LanguageToggle.tsx   # Language switcher
│       └── index.ts
├── pages/                       # Page components
│   ├── OnboardingPage.tsx       # Onboarding container
│   ├── ContactInfoStep.tsx      # Step 1: Contact info
│   ├── ProfileSetupStep.tsx     # Step 2: Profile setup
│   ├── ConfirmationStep.tsx     # Step 3: Confirmation
│   ├── GridPage.tsx             # Restaurant grid view
│   └── index.ts
├── types/                       # TypeScript definitions
│   ├── restaurant.ts            # Restaurant, service, eco types
│   ├── form.ts                  # Form schemas and types
│   ├── constants.ts             # SERVICE_TYPES, ECO_FEATURES
│   └── index.ts                 # Central exports
├── utils/                       # Utility functions
│   ├── restaurant.ts            # Filtering, sorting, scoring
│   ├── navigation.ts            # Custom routing utilities
│   └── index.ts
├── i18n/                        # Internationalization
│   ├── config.ts                # i18next configuration
│   └── locales/
│       ├── en.json              # English translations
│       └── es.json              # Spanish translations
├── lib/
│   └── utils.ts                 # cn() utility for class merging
├── hooks/                       # Custom hooks
│   ├── redux.ts                 # Typed Redux hooks
│   └── index.ts
└── App.tsx                      # Root component with routing
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ (recommended: v20 or later)
- pnpm (preferred) or npm

### Installation

1. **Clone the repository**:
```bash
git clone <your-repo-url>
cd restaurant-onboarding
```

2. **Install dependencies**:
```bash
pnpm install
# or
npm install
```

3. **Start development server**:
```bash
pnpm dev
# or
npm run dev
```

4. **Open in browser**:
Navigate to `http://localhost:5173`

### Adding shadcn/ui Components

If you want to add more shadcn/ui components:

```bash
npx shadcn@latest add <component-name>
```

For example:
```bash
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add toast
```

Components will be added to `src/components/ui/` and are fully customizable.

### Build for Production

```bash
pnpm build
# or
npm run build
```

Preview production build:
```bash
pnpm preview
# or
npm run preview
```

## 🎨 Responsive Design

The application is fully responsive across all device sizes:

- **Mobile (< 640px)**: Single column layout, optimized touch targets
- **Tablet (640px - 1024px)**: 2-column grid, comfortable spacing
- **Desktop (1024px+)**: 3-4 column grid, full feature visibility

All forms, cards, and navigation elements adapt fluidly to screen size.

## 🤖 AI-Enhanced Development

This project was developed with assistance from AI tools, which significantly accelerated development in the following areas:

### AI Contributions

1. **Form Validation Logic**
   - Zod schema generation for contact info and profile validation
   - Phone number regex patterns supporting multiple formats
   - Error message translations

2. **Responsive Layout Implementation**
   - Tailwind CSS breakpoint configurations
   - Grid layout responsive patterns
   - Mobile-first design approach

3. **Type Safety Architecture**
   - Comprehensive TypeScript type definitions
   - Type-safe Redux hooks and selectors
   - Form type inference from Zod schemas

4. **Component Scaffolding**
   - Reusable form component patterns
   - Card component composition
   - Filter and sort logic implementation

5. **Internationalization Setup**
   - i18next configuration
   - Translation key structure
   - Dynamic language switching logic

### AI Tool Usage Notes

- **GitHub Copilot**: Used for autocomplete and boilerplate generation
- **AI Chat**: Helped design extensible architecture patterns and resolve TypeScript type issues
- **Value Added**: 
  - Reduced development time by ~40%
  - Improved code consistency
  - Caught edge cases in validation logic
  - Suggested accessible component patterns

## 📝 Testing

### Manual Testing Checklist

- [ ] **Onboarding Flow**
  - [ ] Fill out contact info with valid data
  - [ ] Test phone validation with various formats
  - [ ] Upload logo image
  - [ ] Select service types
  - [ ] Select eco features and verify score updates
  - [ ] Navigate back/forward between steps
  - [ ] Submit complete form

- [ ] **Grid View**
  - [ ] Verify restaurants display correctly
  - [ ] Test filtering by service types
  - [ ] Test filtering by eco features
  - [ ] Test minimum eco score filter
  - [ ] Test sorting options
  - [ ] Verify responsive layout on different screen sizes

- [ ] **Internationalization**
  - [ ] Toggle between English and Spanish
  - [ ] Verify all text updates correctly
  - [ ] Check form validation messages in both languages

## 🔮 Future Enhancements

### Potential Additional Features

1. **Additional Feature Categories**
   - Accessibility features (wheelchair access, braille menus)
   - Nutrition features (allergen-free, organic ingredients)
   - Technology features (online ordering, mobile app)

2. **Enhanced Functionality**
   - Restaurant detail view with full information
   - Edit existing restaurants
   - Delete restaurants
   - Export restaurant data (CSV/PDF)
   - Search functionality by name
   - Pagination for large datasets

3. **UI/UX Improvements**
   - Dark mode support (theme infrastructure already in place)
   - Toast notifications for actions (add shadcn/ui toast)
   - Confirmation dialogs (add shadcn/ui dialog)
   - Loading skeletons for better perceived performance
   - Image optimization and lazy loading

4. **Data Persistence**
   - Local storage integration
   - Backend API integration (REST or GraphQL)
   - Database persistence (PostgreSQL, MongoDB)
   - Image upload to cloud storage (S3, Cloudinary)

5. **Advanced Features**
   - User authentication and authorization
   - Restaurant owner dashboards
   - Analytics and reporting
   - Photo gallery for each restaurant
   - Rating and review system
   - Map integration for restaurant locations

### Recommended shadcn/ui Components to Add

- **Dialog**: For confirmation modals and edit forms
- **Toast**: For success/error notifications
- **Select**: For improved dropdown selections
- **Tabs**: For organizing restaurant detail views
- **Avatar**: For user profiles
- **Badge**: Replace custom Badge with shadcn version

## 📄 License

MIT License - feel free to use this project for learning or as a foundation for your own applications.

## 👤 Contact

For questions, feedback, or collaboration opportunities, please reach out via the repository issues or submit a pull request.

---

**Built with ❤️ using React, TypeScript, and modern web technologies**
