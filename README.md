# Hotel Booking System

A dynamic hotel booking application built with React and TypeScript that allows users to select travel destinations, choose hotels, and configure meal plans based on board type selections.

## 🚀 Live Demo

[Deploy URL will be added here]

## 📋 Features

- **Step-by-step Booking Process**: Intuitive 3-step wizard interface
- **Dynamic Configuration**: Select citizenship, dates, destination, and board type
- **Smart Meal Selection**: Automatic enforcement of board type rules
  - Full Board (FB): Both lunch and dinner can be selected
  - Half Board (HB): Only lunch OR dinner (mutually exclusive)
  - No Board (NB): No meal selections allowed
- **Real-time Price Calculation**: Live total calculation with daily breakdown
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- **TypeScript**: Full type safety throughout the application
- **Form Validation**: Comprehensive validation with user feedback

## 🛠️ Technology Stack

- **Framework**: React 18 with TypeScript
- **State Management**: Context API with useReducer
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Package Manager**: npm/yarn/pnpm

## 📦 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm, yarn, or pnpm

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone [your-repo-url]
   cd hotel-booking-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Install Tailwind CSS** (if not already configured)
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

4. **Configure Tailwind CSS**
   
   Update `tailwind.config.js`:
   ```javascript
   /** @type {import('tailwindcss').Config} */
   export default {
     content: [
       "./index.html",
       "./src/**/*.{js,ts,jsx,tsx}",
     ],
     theme: {
       extend: {},
     },
     plugins: [],
   }
   ```

5. **Add Tailwind directives to your CSS**
   
   Update `src/index.css`:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

6. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

7. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📁 Project Structure

```
src/
├── types/
│   └── index.ts                    # TypeScript interfaces and types
├── data/
│   └── mockData.ts                 # Static data (countries, hotels, meals)
├── components/
│   ├── Step1_InitialConfiguration.tsx
│   ├── Step2_DailyConfiguration.tsx
│   ├── Step3_Summary.tsx
│   └── MealSelector.tsx            # Reusable meal selection component
├── context/
│   └── BookingContext.tsx          # Context API state management
├── utils/
│   └── calculations.ts             # Price calculation utilities
├── App.tsx                         # Main application component
└── index.css                       # Tailwind CSS imports
```

## 🏗️ Architecture Decisions

### State Management

**Context API with useReducer** was chosen over Redux for several reasons:

1. **Simplicity**: The application has a well-defined, linear flow that doesn't require complex state management
2. **Built-in Solution**: No additional dependencies needed
3. **Type Safety**: Excellent TypeScript support
4. **Performance**: Adequate for the application's scope with proper component memoization if needed

### Component Architecture

- **Step-based Components**: Each step is isolated in its own component for maintainability
- **Reusable Components**: `MealSelector` component demonstrates DRY principles
- **Single Responsibility**: Each component has a clear, focused purpose
- **Separation of Concerns**: Business logic (calculations) separated from UI components

### Data Flow

```
User Input → Component → Context Action → Reducer → State Update → UI Re-render
```

### Form Validation

- Client-side validation with real-time feedback
- Required field validation
- Date range validation (minimum 1 day, maximum 30 days)
- Hotel selection enforcement before proceeding

## 💡 Key Implementation Details

### Board Type Logic

The meal selection logic is implemented in `MealSelector.tsx` and enforced in `Step2_DailyConfiguration.tsx`:

- **FB (Full Board)**: No restrictions, both meals can be selected
- **HB (Half Board)**: When one meal is selected, the other is automatically cleared
- **NB (No Board)**: Both meal dropdowns are disabled

### Price Calculation

The `calculatePriceBreakdown` utility function:
1. Iterates through all daily selections
2. Matches hotel and meal IDs to their respective prices
3. Calculates per-day totals (hotel + lunch + dinner)
4. Computes grand total across all days

### Responsive Design

- Mobile-first approach using Tailwind CSS
- Responsive grid layouts for multi-column data
- Optimized table design with horizontal scroll on mobile
- Touch-friendly form controls

## 🎯 Business Rules Implementation

1. **Required Hotel Selection**: Users must select a hotel for every day before proceeding to summary
2. **Date Validation**: Start date cannot be in the past
3. **Board Type Enforcement**: Meal selection rules are strictly enforced based on board type
4. **Price Transparency**: All prices are shown inline with selections
5. **Edit Capability**: Users can go back to any step to modify their selections

## 🧪 Testing Considerations

While unit tests are not included in this implementation, here's how they would be structured:

### Recommended Test Cases

1. **Component Tests**
   - Step navigation works correctly
   - Form validation displays errors
   - Board type rules are enforced

2. **Utility Function Tests**
   - Price calculation accuracy
   - Date formatting
   - Edge cases (zero meals, zero days)

3. **Integration Tests**
   - Complete booking flow
   - State persistence across steps
   - Edit functionality

### Testing Tools
- Jest for unit tests
- React Testing Library for component tests
- Cypress or Playwright for E2E tests

## 🚀 Deployment

### Build for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 🔮 Future Improvements

### Potential Enhancements

1. **Persistence**
   - Save booking configurations to localStorage
   - Load previous bookings
   - Export/import functionality

2. **Advanced Features**
   - PDF export of summary
   - Email confirmation
   - Multi-currency support
   - Seasonal pricing
   - Hotel availability checking

3. **UX Improvements**
   - Animations and transitions
   - Loading states
   - Toast notifications
   - Undo/redo functionality

4. **Testing**
   - Comprehensive unit test suite
   - Integration tests
   - E2E tests

5. **Accessibility**
   - ARIA labels
   - Keyboard navigation
   - Screen reader optimization

6. **Backend Integration**
   - API integration for real hotel data
   - User authentication
   - Booking confirmation system

## 📝 Known Limitations

1. **Static Data**: Currently uses hardcoded data instead of API calls
2. **No Persistence**: Booking data is lost on page refresh
3. **Limited Validation**: Could add more sophisticated validation (e.g., hotel availability)
4. **Single Currency**: Only supports USD pricing
5. **No Authentication**: No user accounts or booking history

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

[Your Name]

## 🙏 Acknowledgments

- Technical assessment provided by [Company Name]
- Built as part of frontend technical evaluation#   h o t e - b o o k i n g - f o r m  
 