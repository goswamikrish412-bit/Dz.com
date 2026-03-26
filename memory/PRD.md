# Product Requirements Document (PRD)
## DZ Dance & Fitness Temple Website

**Created:** December 26, 2024
**Last Updated:** December 26, 2024

---

## Original Problem Statement

Create a complete working static website for a dance academy named "DZ Dance & Fitness Temple" using React.

### Requirements:
- Professional premium color scheme: Black, Purple, Red, White
- Clean, modern, and attractive layout
- Fully mobile responsive
- All sections must be functional with smooth scrolling

### Required Sections:
1. **Home/Hero Section** - Hero heading with "Join Now" button
2. **About Section** - Introduction to the academy
3. **Services Section** - 9 dance services with images
4. **Gallery Section** - Grid layout with dance academy photos
5. **Contact Section** - Phone, WhatsApp, Address, Hours, Google Map

### Contact Information:
- Phone: 9306926762
- WhatsApp: https://wa.me/919306926762
- Address: 476-R, Near Bal Vikas School, Model Town, Panipat, Haryana - 132103
- Hours: Mon-Sat: 6 AM - 10 PM, Sunday: 9 AM - 5 PM

### Services:
1. Hip Hop
2. Beginner Classes
3. Intermediate Classes
4. Advanced Classes
5. Youth Classes
6. Lyrical Contemporary Dance
7. Private Lessons
8. Zumba
9. Choreography

---

## Architecture & Tech Stack

### Frontend:
- React 19.0.0
- React Router DOM for navigation
- Tailwind CSS for styling
- Shadcn UI components (Card, Button, Icons)
- Responsive design with mobile-first approach

### Design:
- Black/Purple/Red gradient theme
- Fixed header navigation
- Smooth scroll behavior
- Hover effects and transitions
- Mobile responsive (breakpoints at 768px and 480px)

---

## What's Been Implemented

### Completed Features (December 26, 2024):

#### 1. Header Navigation ✓
- Fixed position header with gradient background
- Navigation menu: Home, About, Services, Gallery, Contact
- Pink logo with hover effects
- Mobile responsive

#### 2. Hero Section ✓
- Full viewport height
- Purple to red gradient background
- Gradient text effect on title
- "Join Now" CTA button with hover animation
- Smooth scroll to contact section on click

#### 3. About Section ✓
- White background for contrast
- Centered content layout
- Two-paragraph introduction
- Gradient text on section title

#### 4. Services Section ✓
- Dark background (#111)
- 9 service cards in responsive grid
- Professional dance images from Unsplash
- Card hover effects (lift + glow)
- Each card includes title, image, and description

#### 5. Gallery Section ✓
- User's uploaded images integrated
- 6-image grid layout
- Aspect ratio maintained (1:1)
- Zoom effect on hover
- Mix of academy photos and professional images

#### 6. Contact Section ✓
- Two-column layout
- Contact info card with pink border
- Lucide React icons (Phone, MessageCircle, MapPin, Clock)
- Clickable phone number and WhatsApp link
- Google Maps iframe integration
- Opening hours displayed

#### 7. Footer ✓
- Gradient background matching header
- Three-column layout
- Contact info, address, and timing
- Copyright notice
- All links functional

#### 8. Mobile Responsiveness ✓
- Navigation menu hidden on mobile (< 768px)
- Single column layouts for small screens
- Adjusted font sizes and spacing
- Gallery grid adapts to screen size

---

## User Personas

### Primary Users:
1. **Parents** - Looking for quality dance classes for children
2. **Young Adults** - Interested in fitness and dance for personal growth
3. **Dance Enthusiasts** - Seeking professional training and choreography
4. **Beginners** - Want to start their dance journey

---

## Core Requirements (Static)

### Functional:
- [x] Smooth navigation between sections
- [x] Clickable phone and WhatsApp links
- [x] Interactive "Join Now" button
- [x] Embedded Google Maps
- [x] All navigation links functional
- [x] Responsive across devices

### Design:
- [x] Black/Purple/Red/White color scheme
- [x] Gradient backgrounds
- [x] Hover effects on interactive elements
- [x] Professional typography
- [x] Grid layouts for services and gallery
- [x] Consistent spacing and padding

---

## Prioritized Backlog

### P0 Features (Critical - Completed):
- ✓ All sections implemented
- ✓ Contact information displayed
- ✓ Gallery with user images
- ✓ Mobile responsive design

### P1 Features (High Priority - Future):
- [ ] Mobile hamburger menu for navigation
- [ ] Contact form for inquiries
- [ ] Testimonials section
- [ ] Social media links
- [ ] Image lazy loading optimization

### P2 Features (Medium Priority - Future):
- [ ] Animation on scroll
- [ ] Video gallery section
- [ ] Class schedule/timetable
- [ ] Online registration form
- [ ] Newsletter subscription
- [ ] SEO optimization

---

## Next Tasks List

### Immediate:
1. Website is complete and ready for deployment
2. User can add more personal photos to gallery
3. Optional: Add mobile hamburger menu

### Future Enhancements:
1. Add contact form with backend integration
2. Include testimonials from students
3. Add social media integration
4. Create class schedule page
5. Implement online registration system

---

## Notes

- No backend required for this static/informational website
- All contact methods use direct links (tel:, wa.me)
- Images are hosted externally (Unsplash + user uploads)
- Website is fully functional and production-ready
- Smooth scroll behavior implemented for better UX
