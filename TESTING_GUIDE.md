# Testing Guide - Restaurant Onboarding System

## Quick Start
1. The dev server is running at: http://localhost:5173
2. Click "Add New" to start the onboarding process
3. Toggle between EN/ES using the language button in the top-right

## Feature Testing Scenarios

### Scenario 1: Complete Onboarding Flow
**Steps:**
1. Click "Add New" button
2. **Step 1 - Contact Info:**
   - Enter restaurant name: "Green Bistro"
   - Enter phone: "+1 (555) 123-4567"
   - Enter WhatsApp (optional): "+1 (555) 987-6543"
   - Enter email (optional): "contact@greenbistro.com"
   - Click "Next"
3. **Step 2 - Profile Setup:**
   - Upload a logo/photo (any image)
   - Select service types: Dine-In, Delivery
   - Select eco features: Bicycle Delivery, Biodegradable Straws, Reusable Utensils
   - Observe eco score updates to 3/5
   - Click "Next"
4. **Step 3 - Confirmation:**
   - Review all information
   - Click "Submit"
   - Should redirect to restaurant grid

### Scenario 2: Form Validation Testing
**Test phone validation:**
- Try empty phone → Should show error
- Try invalid format "123" → Should show error
- Try valid format "+52 555 123 4567" → Should accept

**Test name validation:**
- Try empty name → Should show error
- Try single character "A" → Should show error
- Try valid name "Restaurant" → Should accept

**Test service types:**
- Try submitting without selecting any → Should show error
- Select at least one → Should proceed

### Scenario 3: Grid Filtering
**Setup:** Add 3-4 restaurants with different features

**Test filters:**
1. Click filter icon to expand filters
2. **Filter by service type:**
   - Check "Delivery" → Should show only restaurants with delivery
3. **Filter by eco features:**
   - Check "Bicycle Delivery" → Should show restaurants with that feature
4. **Filter by minimum eco score:**
   - Set to "3" → Should show only restaurants with score ≥ 3
5. **Combine filters:**
   - Select multiple filters → Should show restaurants matching ALL criteria
6. **Clear filters:**
   - Click "Clear Filters" → Should show all restaurants

### Scenario 4: Sorting
**Test sort options:**
1. Sort by "Eco Score" (default) → Highest score first
2. Sort by "Name" → Alphabetical order
3. Sort by "Date Added" → Most recent first

### Scenario 5: Responsive Design Testing
**Desktop (>1024px):**
- Grid should show 3-4 columns
- Filters should be side-by-side
- All features visible

**Tablet (640-1024px):**
- Grid should show 2 columns
- Filters adapt to available space
- Touch targets comfortable

**Mobile (<640px):**
- Grid should show 1 column
- Filters stack vertically
- Form inputs full width
- Navigation easily accessible

### Scenario 6: Internationalization
**Test language switching:**
1. Click language toggle (EN/ES button)
2. Verify all text updates:
   - Navigation labels
   - Form labels and placeholders
   - Button text
   - Feature names
   - Grid filters and sorting labels
3. Fill out form in Spanish
4. Submit and verify restaurant card displays in Spanish
5. Switch back to English
6. Verify all content updates

### Scenario 7: Navigation & Back Button
**Test step navigation:**
1. Start onboarding
2. Fill Step 1, go to Step 2
3. Click "Back" → Should return to Step 1 with data preserved
4. Proceed to Step 3
5. Click "Edit" on contact section → Should go back with data
6. Click browser back button → Should work correctly

## Edge Cases to Test

### Empty States
- [ ] Visit grid with no restaurants → Should show "No restaurants found" message

### Image Upload
- [ ] Upload very large image (>5MB) → Should handle gracefully
- [ ] Upload non-image file → Should reject or handle
- [ ] Skip image upload → Should work without image

### Form Data Preservation
- [ ] Fill Step 1, go to Step 2, click Back → Data should persist
- [ ] Refresh page during onboarding → Currently will reset (expected behavior)

### Filter Edge Cases
- [ ] Apply filters that match no restaurants → Show empty state
- [ ] Clear individual filters → Should update results
- [ ] Toggle filters rapidly → Should handle smoothly

## Visual Inspection Checklist

### UI/UX Quality
- [ ] Progress bar updates correctly on each step
- [ ] Buttons have hover states
- [ ] Form inputs have focus states
- [ ] Error messages are visible and clear
- [ ] Success state after submission is clear
- [ ] Cards have hover effects
- [ ] Badges are visually distinct
- [ ] Language toggle is intuitive

### Accessibility
- [ ] All buttons have clear labels
- [ ] Form inputs have associated labels
- [ ] Error messages are announced
- [ ] Tab navigation works correctly
- [ ] Color contrast is sufficient
- [ ] Touch targets are at least 44x44px

### Responsive Behavior
- [ ] No horizontal scrolling on mobile
- [ ] Images scale properly
- [ ] Text is readable at all sizes
- [ ] Buttons are not cut off
- [ ] Grid layout adapts smoothly

## Performance Testing
- [ ] Page loads quickly (<2s)
- [ ] Filtering is instant
- [ ] Sorting is instant
- [ ] Language switching is instant
- [ ] Form validation responds immediately
- [ ] No noticeable lag when typing

## Browser Compatibility
Recommended testing in:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if available)

## Known Limitations (by design)
1. **No persistence**: Data is lost on page refresh (in-memory only)
2. **No authentication**: Anyone can add/view restaurants
3. **No edit/delete**: Can only add new restaurants
4. **Simple navigation**: Uses client-side state, not full routing
5. **No backend**: All data stored in Redux (client-side only)

## Success Criteria
✅ All form validations work correctly
✅ Multi-step flow navigation is smooth
✅ Eco score calculates correctly
✅ Grid displays restaurants properly
✅ Filters and sorting work as expected
✅ Responsive layout works on all screen sizes
✅ Language toggle works for all text
✅ No console errors
✅ Build succeeds without warnings

---

**Happy Testing! 🎉**
