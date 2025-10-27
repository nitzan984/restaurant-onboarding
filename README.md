# Restaurant Onboarding System

A comprehensive, multi-step restaurant onboarding platform with profile management, eco-feature tracking, and an advanced filtering system. Built with React, TypeScript, Redux Toolkit, and Tailwind CSS.

## 🌟 Features

### Multi-Step Onboarding Form
- **Step 1: Contact Information**
  - Restaurant name (required)
  - Phone number with validation (required)
  - WhatsApp number (optional)
  - Email address (optional)
  - Real-time validation using Zod schemas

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

- **Step 3: Confirmation**
  - Review all entered information
  - Edit capability to go back to previous steps
  - Final submission

### Restaurant Directory
- **Responsive Grid Layout**
  - 1 column on mobile
  - 2 columns on tablet
  - 3-4 columns on desktop
  - Beautiful card-based design

- **Advanced Filtering**
  - Filter by service types
  - Filter by individual eco features
  - Minimum eco score threshold
  - Multiple filters can be combined

- **Sorting Options**
  - Sort by eco score (default, descending)
  - Sort by restaurant name (alphabetical)
  - Sort by date added

- **Restaurant Cards Display**
  - Logo/photo or placeholder
  - Restaurant name
  - Service type badges
  - Eco score with visual indicator
  - Preview of eco features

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

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **State Management**: Redux Toolkit
- **Form Management**: React Hook Form + Zod validation
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Internationalization**: i18next + react-i18next

### Project Structure

```
src/
├── app/
│   └── store.ts                 # Redux store configuration
├── features/
│   └── onboarding/
│       └── onboardingSlice.ts   # Onboarding state management
├── components/
│   ├── form/                    # Reusable form components
│   │   ├── Input.tsx
│   │   ├── Checkbox.tsx
│   │   ├── FileUpload.tsx
│   │   └── Button.tsx
│   ├── grid/                    # Restaurant grid components
│   │   ├── RestaurantCard.tsx
│   │   ├── RestaurantGrid.tsx
│   │   └── FilterControls.tsx
│   └── ui/                      # UI primitives
│       ├── Card.tsx
│       ├── Badge.tsx
│       └── LanguageToggle.tsx
├── pages/                       # Page components
│   ├── OnboardingPage.tsx
│   ├── ContactInfoStep.tsx
│   ├── ProfileSetupStep.tsx
│   ├── ConfirmationStep.tsx
│   └── GridPage.tsx
├── types/                       # TypeScript definitions
│   ├── restaurant.ts
│   ├── form.ts
│   └── index.ts
├── utils/                       # Utility functions
│   ├── restaurant.ts            # Filtering, sorting, scoring
│   └── navigation.ts
├── i18n/                        # Internationalization
│   ├── config.ts
│   └── locales/
│       ├── en.json
│       └── es.json
└── hooks/                       # Custom hooks
    ├── redux.ts
    └── index.ts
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

3. **Data Persistence**
   - Local storage integration
   - Backend API integration
   - Database persistence

4. **Advanced Features**
   - User authentication
   - Restaurant owner dashboards
   - Analytics and reporting
   - Photo gallery for each restaurant

## 📄 License

MIT License - feel free to use this project for learning or as a foundation for your own applications.

## 👤 Contact

For questions, feedback, or collaboration opportunities, please reach out via the repository issues or submit a pull request.

---

**Built with ❤️ using React, TypeScript, and modern web technologies**
