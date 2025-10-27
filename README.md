# Restaurant Onboarding System

A modern, accessible, and fully internationalized multi-step restaurant onboarding platform with profile management, eco-feature tracking, and an advanced filtering system. Built with React 19, TypeScript, Redux Toolkit, Tailwind CSS, and shadcn/ui components.

**Repository**: [https://github.com/nitzan984/restaurant-onboarding](https://github.com/nitzan984/restaurant-onboarding)

## 🌟 Key Highlights

- ✅ **100% Localized** - Full English/Spanish support with instant language switching
- ✅ **Real-Time Validation** - Form validation with animated error messages and icons
- ✅ **Fully Accessible** - WCAG-compliant with proper ARIA labels and keyboard navigation
- ✅ **Modern UI** - Restaurant-industry aesthetics with smooth animations and transitions
- ✅ **Theme Support** - Green eco-focused theme using CSS variables (dark mode ready)
- ✅ **Responsive Design** - Mobile-first approach with fluid layouts across all breakpoints
- ✅ **Zero Hardcoded Text** - All user-facing text uses translation system

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ (recommended: v20 or later)
- pnpm

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/nitzan984/restaurant-onboarding.git
cd restaurant-onboarding
```

2. **Install dependencies**:
```bash
pnpm install
```

3. **Start development server**:
```bash
pnpm dev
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
```

Preview production build:
```bash
pnpm preview
```

## 🌟 Features

### Multi-Step Onboarding Form
- **Step 1: Contact Information**
  - Restaurant name (required, min 2 characters)
  - Phone number with flexible format validation (required)
  - WhatsApp number (optional, validated if provided)
  - Email address (optional, validated if provided)
  - **Real-time validation** using Zod schemas with `onChange` mode
  - Accessible form labels with proper ARIA attributes
  - Animated error messages with AlertCircle icons
  - Step indicator badge (Step 1 of 3)
  - Gradient progress bar with visual feedback

- **Step 2: Profile Setup**
  - Logo/storefront photo upload with drag-and-drop preview
  - Service type selection (dine-in, delivery, catering) - minimum 1 required
  - Eco-friendly features multi-select:
    - Bicycle delivery
    - Biodegradable straws
    - Reusable utensils
    - Compostable containers
    - No single-use plastics
  - **Dynamic eco score calculation** (0-5 based on selected features)
  - Real-time score display with Leaf icon
  - Interactive checkboxes with proper accessibility
  - Step indicator badge (Step 2 of 3)
  - Visual validation feedback

- **Step 3: Confirmation**
  - Review all entered information with organized sections
  - Edit capability to go back to previous steps
  - Restaurant logo preview
  - Service type badges with color coding
  - Eco features display with score badge
  - Final submission with success animation
  - Glowing CheckCircle with backdrop blur effect
  - Step indicator badge (Step 3 of 3)

### Restaurant Directory
- **Hero Header**
  - Large, bold typography (4xl-6xl responsive)
  - Eco-focused subtitle with mission statement
  - Gradient accent bar
  - Prominent "Add New" button with shadow effects

- **Responsive Grid Layout**
  - 1 column on mobile (< 768px)
  - 2 columns on tablet (768px - 1024px)
  - 3 columns on desktop (1024px - 1280px)
  - 4 columns on large desktop (1280px+)
  - Beautiful shadcn/ui card-based design
  - Smooth hover effects (lift, shadow, scale)

- **Advanced Filtering**
  - Filter by service types (multiple selection)
  - Filter by individual eco features (multiple selection)
  - Minimum eco score threshold (0-5 slider input with star icon)
  - Multiple filters can be combined
  - Visual filter controls with rounded corners and shadows
  - Clear/reset functionality with destructive hover state
  - Results count badge
  - Collapsible filter panel

- **Sorting Options**
  - Sort by eco score (default, descending)
  - Sort by restaurant name (alphabetical)
  - Sort by date added (newest first)
  - Accessible select dropdown with keyboard support

- **Restaurant Cards Display**
  - Large header image (h-56 sm:h-64) with gradient placeholder
  - Group hover effects with scale transitions
  - Building2 icon placeholder (72px) for restaurants without logos
  - Restaurant name with hover color change to primary
  - Service type badges with info variant
  - **Dynamic eco score display** (X/5 format)
  - Eco score visual indicator with Leaf icon
  - Preview of up to 3 eco features in rounded chips
  - "+X more" badge for additional features
  - Star rating display (★)
  - Circular icon backgrounds
  - Divider lines with centered text
  - Shadow effects (shadow-2xl on hover)
  - Smooth animations and transitions

### Internationalization (i18n)
- **Language Toggle**: Prominent top-right button with backdrop blur
  - Switches between English (EN) and Spanish (ES)
  - Globe icon with primary color
  - Accessible with ARIA label
  - Rounded design with hover effects

- **Complete Translation Coverage (70 keys)**:
  - All UI labels and buttons
  - App title and navigation
  - Form validation messages (real-time translated)
  - Field labels and placeholders
  - Feature names and descriptions
  - Grid filters and sorting options
  - Empty states and helper text
  - Step indicators with dynamic variables
  - ARIA labels and alt text
  - Error messages with icons

- **Translation Categories**:
  - `common` (15 keys): Buttons, actions, step indicators
  - `nav` (4 keys): Navigation and app title
  - `contactInfo` (9 keys): Contact form labels
  - `profileSetup` (10 keys): Profile step labels
  - `confirmation` (5 keys): Review step
  - `serviceTypes` (3 keys): Service options
  - `ecoFeatures` (5 keys): Eco feature names
  - `grid` (12 keys): Directory filters and display
  - `sort` (3 keys): Sort options
  - `validation` (6 keys): Error messages

- **Persistent Language Selection**: Automatically saved and restored

## 🎨 Design System

## � Design System

### Green Eco-Focused Theme
Perfect for sustainable restaurant applications:
- **Primary Color**: `hsl(142.1 76.2% 36.3%)` - Vibrant eco-green
- **Theme Variables**: Background, foreground, card, muted, primary, secondary, destructive, border, input, ring, accent
- **Dark Mode Ready**: All colors use CSS variables for easy theme switching
- **Consistent Styling**: No hardcoded colors - all components use theme tokens

### Visual Polish
- **Restaurant-Industry Aesthetics**: 
  - Large, prominent imagery emphasizing food and ambiance
  - Bold typography with clear hierarchy (text-4xl to text-6xl)
  - High-quality hover states and transitions
  - Shadow effects for depth (shadow-xl, hover:shadow-2xl)
  
- **Smooth Animations**:
  - Card hover: lift (-translate-y-2) + shadow enhancement
  - Image zoom: scale-110 on group hover
  - Error messages: fade-in and slide-in-from-top
  - Progress bars: gradient transitions
  - Button states: all with transition-colors

- **Responsive Typography**:
  - Mobile: text-3xl headings
  - Tablet: text-4xl-5xl headings  
  - Desktop: text-5xl-6xl headings
  - Proper line-height and tracking for readability

### Component Library (shadcn/ui)
All UI components use shadcn/ui with Radix UI primitives:
- **Button**: 6 variants (default, outline, secondary, destructive, ghost, link)
- **Card**: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter
- **Checkbox**: Accessible Radix checkbox with proper keyboard support
- **Input**: Theme-aware input with focus states
- **Badge**: Custom badge with success, info, and default variants

### Accessibility Features
- ✅ **ARIA Labels**: All interactive elements properly labeled
- ✅ **Keyboard Navigation**: Full keyboard support for forms and navigation
- ✅ **Focus States**: Visible focus rings on all interactive elements
- ✅ **Error Association**: `aria-invalid` and `aria-describedby` on form fields
- ✅ **Semantic HTML**: Proper heading hierarchy and landmark regions
- ✅ **Screen Reader Friendly**: Descriptive alt text and labels

## �🏗️ Architecture & Extensibility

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

- **Frontend Framework**: React 19.1.1 with TypeScript 5.9.3 (strict mode)
- **Build Tool**: Vite 7.1.7 with path aliases (@/* → ./src/*)
- **State Management**: Redux Toolkit 2.9.2
- **Form Management**: React Hook Form 7.65.0 + Zod 4.1.12 validation
  - Real-time validation with `onChange` mode
  - Generic validation schemas with translation support
  - Type-safe form data with Zod inference
- **UI Components**: shadcn/ui with Radix UI primitives
  - Button, Card (with all subcomponents), Checkbox (Radix), Input
  - No custom wrappers - direct component usage
  - Consistent design system with theme support
  - Accessible components with ARIA support out of the box
- **Styling**: Tailwind CSS 3.4.18 with tailwindcss-animate
  - Mobile-first responsive design
  - Custom theme colors via CSS variables
  - Smooth animations and transitions
- **Utilities**: 
  - clsx + tailwind-merge (cn utility) for conditional classes
  - class-variance-authority for component variants
- **Icons**: Lucide React 0.548.0 (Building2, Leaf, AlertCircle, CheckCircle, Filter, Plus, Phone, Mail, MessageSquare, X, Upload, Languages)
- **Internationalization**: i18next 25.6.0 + react-i18next 16.2.1
  - 70 translation keys across 9 categories
  - Dynamic variable interpolation ({{current}}, {{total}}, {{count}})
  - Real-time language switching
  - Translation factory functions for Zod schemas

### Key Architecture Decisions

#### Real-Time Validation System
- **Mode**: `onChange` validation for immediate user feedback
- **Translation Support**: Validation schemas use factory functions with i18n
- **Visual Feedback**: Animated error messages with icons
- **Accessibility**: Proper ARIA attributes on all form fields
- **Example**:
```typescript
const {
  register,
  formState: { errors },
} = useForm<ContactInfoFormData>({
  resolver: zodResolver(createContactInfoSchema(t)),
  mode: 'onChange', // Real-time validation
});
```

#### Eco Score System
- **Calculation**: Dynamic count of selected eco features
- **Maximum Score**: Auto-calculated from `ECO_FEATURES.length` (currently 5)
- **Display Format**: "X/Y" where X = selected count, Y = max possible
- **Extensible**: Adding new features automatically updates max score
- **No Hardcoding**: All values derived from constants array

#### Theme Integration
- **CSS Variables**: All colors defined in `src/index.css`
- **No Hardcoded Colors**: Components use semantic tokens (bg-primary, text-foreground, etc.)
- **Benefits**: 
  - Easy dark mode implementation (just swap CSS variables)
  - Consistent color usage across entire app
  - Type-safe with Tailwind's IntelliSense

#### shadcn/ui Integration
The project uses shadcn/ui for all UI components, providing:
- **Consistency**: All components follow the same design language
- **Accessibility**: Built on Radix UI primitives with full ARIA support
- **Customization**: Components are copied into your project, fully customizable
- **Type Safety**: Full TypeScript support with proper typing
- **Theme Support**: Uses CSS variables for theming (dark mode ready)
- **No Wrappers**: Direct component usage without abstraction layers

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

### Verification Documentation

The project includes comprehensive verification documentation:
- **VALIDATION_VERIFICATION.md**: Real-time validation testing guide
- **LOCALIZATION_VERIFICATION.md**: Complete i18n audit and testing checklist

### Manual Testing Checklist

- [ ] **Onboarding Flow**
  - [ ] Fill out contact info with valid data
  - [ ] Test phone validation with various formats (+1-555-123-4567, (555) 123-4567, etc.)
  - [ ] Trigger validation errors and verify real-time display
  - [ ] Switch language and verify error messages update
  - [ ] Upload logo image and verify preview
  - [ ] Select service types (test minimum 1 requirement)
  - [ ] Select eco features and verify score updates in real-time (0/5 → 3/5)
  - [ ] Navigate back/forward between steps
  - [ ] Verify step indicators update (Step 1 of 3, Step 2 of 3, etc.)
  - [ ] Verify progress bar animations
  - [ ] Submit complete form and see success animation

- [ ] **Grid View**
  - [ ] Verify restaurants display correctly with eco scores
  - [ ] Check restaurant cards show correct "X/5" eco score format
  - [ ] Test filtering by service types (multiple selection)
  - [ ] Test filtering by eco features (multiple selection)
  - [ ] Test minimum eco score filter (0-5 with star icon)
  - [ ] Test sorting options (eco score, name, date)
  - [ ] Verify responsive layout on different screen sizes
  - [ ] Test hover effects (card lift, shadow, image scale)
  - [ ] Verify "+X more" badge for restaurants with many features

- [ ] **Internationalization**
  - [ ] Toggle between English and Spanish using top-right button
  - [ ] Verify app title changes: "Restaurant Onboarding" ↔ "Registro de Restaurantes"
  - [ ] Verify navigation buttons: "Restaurants/Add New" ↔ "Restaurantes/Agregar Nuevo"
  - [ ] Check all form labels update correctly
  - [ ] Verify form validation messages in both languages
  - [ ] Check step indicators: "Step 1 of 3" ↔ "Paso 1 de 3"
  - [ ] Verify grid filters and sort options translate
  - [ ] Check restaurant card labels (eco features, service types)

- [ ] **Accessibility**
  - [ ] Tab through all interactive elements
  - [ ] Verify focus states are visible
  - [ ] Test keyboard navigation (Enter, Space for buttons/checkboxes)
  - [ ] Verify ARIA labels with screen reader
  - [ ] Check form error announcements

- [ ] **Responsive Design**
  - [ ] Test on mobile (320px - 640px): Single column, touch-friendly
  - [ ] Test on tablet (640px - 1024px): 2-column grid
  - [ ] Test on desktop (1024px+): 3-4 column grid
  - [ ] Verify typography scales appropriately (text-3xl → text-6xl)
  - [ ] Check navigation layout on small screens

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

## 📄 License

MIT License - feel free to use this project for learning or as a foundation for your own applications.

## 👤 Contact

For questions, feedback, or collaboration opportunities, please reach out via the repository issues or submit a pull request.

---

**Built with ❤️ using React, TypeScript, and modern web technologies**
