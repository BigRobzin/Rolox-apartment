Rolox - Premium Shortlet Apartments

A modern, luxury short-term apartment rental website featuring elegant design, interactive property browsing, and seamless booking functionality. This is a static frontend prototype built with vanilla HTML, CSS, and JavaScript.
Show Image


🔗 **Live Demo:** [Rolox-aparment on GitHub Pages](https://bigrobzin.github.io/Rolox-apartment/)


**Table of Contents**

Project Overview
Features
Technologies Used
Project Structure
Installation & Setup
Usage Guide
Customization
Technical Implementation
Testing Checklist
Known Limitations
Future Enhancements
Browser Compatibility
Troubleshooting
License


**Project Overview**
Rolox is a premium short-term apartment rental platform offering luxury accommodations in prime locations across Nigeria. This comprehensive web application provides a seamless experience for both guests looking for luxury stays and property owners wanting to list their apartments.
Key Highlights:

Static site with no backend (client-side only)
Multiple pages with consistent navigation
Responsive design for all devices
Interactive property filtering and search
Simulated booking flow with validation


**Features**
User-Facing Features
Property Browsing

Featured properties showcase on homepage
Complete property catalog with filtering
Search by location, dates, and guest count
Filter by bedroom count and property type
High-quality property images from Unsplash

Property Details

Interactive property cards with hover effects
Detailed modal view with full information
Comprehensive amenities listing
Price per night display
Booking section with date selection

Booking System

Date range selection (check-in/check-out)
Guest count specification
Price calculation based on nights
Input validation (prevents invalid date ranges)
Booking confirmation alerts

User Experience

Smooth animations and transitions
Responsive design (mobile, tablet, desktop)
Favorite/wishlist toggle
Modal interactions (click, overlay, Escape key)
Pagination controls

Property Owner Features
Property Listing Form

Multi-section comprehensive form
Basic information (title, description, address)
Property details (bedrooms, bathrooms, guests)
Pricing configuration (per night, cleaning fee, deposit)
Amenity selection with checkboxes
Image upload interface
Owner information collection

Support Pages

Booking Guide: Step-by-step instructions
FAQ: Accordion-style questions and answers
Cancellation Policy: Detailed refund terms
Privacy Policy: Data protection information


**Technologies Used:

HTML5: Semantic markup structure
CSS3: Modern styling with gradients, animations, responsive grid layouts
JavaScript (ES6+): Dynamic content rendering and interactive functionality
Font Awesome 6.4.0: Icon library for enhanced UI elements
Unsplash API: High-quality property images


📁 Project Structure 
rolox/
├── index.html              # Homepage with featured properties
├── properties.html         # Full properties catalog
├── about.html             # About page with team info
├── contact.html           # Contact page with form
├── list-property.html     # Property listing form
├── booking-guide.html     # Booking instructions
├── cancellation-policy.html # Cancellation terms
├── privacy-policy.html    # Privacy policy
├── faq.html              # Frequently asked questions
├── index.css             # Main stylesheet (all styling)
├── index.js              # JavaScript functionality
└── README.md             # Project documentation

**Installation & Setup**
Prerequisites

Modern web browser (Chrome, Firefox, Safari, Edge)
Local server for development (optional but recommended)

Quick Start

Clone or download the repository to your local machine
Open the project folder in your preferred code editor
Launch the website by opening index.html in your web browser
Or use a local server (recommended):

bash   # Using Python 3
   python -m http.server 8000
   
   # Using Python 2
   python -m SimpleHTTPServer 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000

Open your browser and navigate to http://localhost:8000

Why use a local server?

Prevents CORS/local-file restrictions
Better mimics production environment
Avoids potential issues with external resources


**Usage Guide**
Browsing Properties

Homepage: View featured properties and use the search form
Properties Page: Browse the complete catalog with advanced filtering
Filter: Click filter buttons to show specific property types
Search: Enter location, dates, and guest count to find properties
View Details: Click any property card to open the detailed modal

Making a Booking (Simulated)

Open a property modal
Select check-in and check-out dates
Click "Book Now"
See booking confirmation (client-side only)

Listing a Property (Simulated)

Click "List Property" in navigation
Fill out the comprehensive form
Submit to see confirmation message (no actual submission)


🔧 Customization
Adding New Properties
Edit the properties array in index.js:
javascriptconst newProperty = {
    id: 11, // Unique ID
    title: "Luxury Waterfront Villa",
    location: "Lekki, Lagos",
    bedrooms: 3,
    bathrooms: 3,
    guests: 6,
    price: 95000,
    image: "https://images.unsplash.com/...",
    type: "3bed", // Options: 1bed, 2bed, 3bed, penthouse
    featured: true,
    description: "Your property description...",
    amenities: ["WiFi", "Pool", "Gym", "Security"]
};

// Add to the properties array
properties.push(newProperty);
Property Types:

1bed - 1 Bedroom apartments
2bed - 2 Bedroom apartments
3bed - 3+ Bedroom apartments
penthouse - Penthouse suites

Changing Colors
Update color values in index.css:
css/* Primary lime-yellow color */
#bdbd0f

/* Gradient complement */
#d4d438, #e8e853

/* Dark backgrounds */
#0a0a0a (body), #141414 (cards)

/* Text colors */
#fff (primary), #e0e0e0 (secondary), #9ca3af (tertiary)
Modifying Styles
Key areas in index.css:

Header & Navigation: Lines 15-75
Buttons: Lines 80-220
Property Cards: Lines 460-600
Modal: Lines 605-720
Responsive: Lines 1000+


**Technical Implementation**
JavaScript Architecture
Key Functions:
javascript// Property Display
displayProperties(propertiesToShow)        // Render featured properties
displayAllProperties(propertiesToShow)    // Render complete catalog

// Filtering & Search
filterProperties(type, buttonElement)     // Filter by property type
filterByLocation(location)                // Filter by location
filterAllProperties(type)                 // Advanced filtering

// Modal & Booking
openModal(id)                             // Open property details modal
closeModal()                              // Close modal
completeBooking(propertyId, price)        // Handle booking submission

// Utilities
toggleFavorite(id)                        // Toggle favorite status
handleSearch(formId, ...)                 // Process search form
Data Structure
javascriptconst properties = [
    {
        id: 1,                    // Unique identifier
        title: "...",             // Property name
        location: "...",          // City, Area
        bedrooms: 3,              // Number of bedrooms
        bathrooms: 3,             // Number of bathrooms
        guests: 6,                // Max guests
        price: 85000,             // Price per night (₦)
        image: "...",             // Image URL
        type: "penthouse",        // Property type
        featured: true,           // Featured flag
        description: "...",       // Full description
        amenities: []             // Array of amenities
    }
];
CSS Architecture
Design System:

Color Palette: Lime-yellow (#bdbd0f) primary with dark backgrounds
Typography: System fonts for optimal performance
Layout: CSS Grid for property cards, Flexbox for components
Responsive: Mobile-first approach with breakpoints at 768px and 1024px

Component Structure:

Buttons (Primary, Secondary, Text variants)
Cards (Property, Value, Team, Contact)
Forms (Search, Contact, Property Listing)
Modal (Overlay, Content, Booking section)
Navigation (Fixed header with blur effect)

Responsive Breakpoints:

Desktop: 1024px and above
Tablet: 768px - 1023px
Mobile: Below 768px


**Testing Checklist**
When making changes, manually test:
Homepage

 Search form validation (all fields required)
 Date validation (checkout > checkin)
 Filter buttons toggle active state
 Featured properties display correctly
 "View All Properties" button works

Properties Page

 All properties load
 Filter buttons work correctly
 Search functionality operates
 Pagination controls visible

Property Modal

 Opens with correct property data
 Displays all amenities
 Date inputs work
 Booking validation works
 Close via: button, overlay, Escape key

Forms

 Contact form validation
 Property listing form sections
 File upload interface
 Form submission alerts

Navigation

 All links work
 Active page highlighting
 Responsive menu (mobile)

General

 No console errors
 Images load properly
 Icons display (Font Awesome)
 Smooth animations
 Responsive on all devices


**Known Limitations**
Backend & Persistence

No backend integration (frontend-only demo)
Property data stored in JavaScript arrays
Form submissions show alert messages (not processed)
No actual payment processing
No data persistence (page reloads reset state)

**Challaneges Faced**

Lack of constant electricity
As a keen and someone who's always worried about the slightest mistake or rather someone who's very meticulous, I had to keep crosschecking, debugging and whatnot

Functionality

Images are placeholder URLs from Unsplash
Booking system is simulated (no real reservations)
No user authentication or accounts
No actual email sending from contact form
Pagination is UI-only (doesn't affect data)

Accessibility

Modal lacks full ARIA attributes
No focus trap in modal
Some elements may not be fully keyboard-navigable
Screen reader support could be improved

Code Structure

Header/footer markup duplicated across pages
CSS and HTML could be more DRY (Don't Repeat Yourself)
No build process or templating system


**Future Enhancements**
Short-term

 Add localStorage for simulated bookings
 Improve modal accessibility (focus management, ARIA)
 Create shared header/footer templates
 Add loading states for better UX
 Implement actual image upload preview

Medium-term

 Backend integration (Node.js/Express or serverless)
 User authentication and accounts
 Booking history and management
 Real payment processing
 Email notifications
 Property owner dashboard
 Review and rating system

Long-term

 Calendar integration with availability
 Map integration for locations
 Multi-language support
 Mobile app (React Native/Flutter)
 Admin panel for property management
 Analytics dashboard
 Advanced search filters (price range, amenities)
 Social media integration


**Browser Compatibility**

✅ Chrome 60+
✅ Firefox 55+
✅ Safari 12+
✅ Edge 79+
✅ Opera 47+

Note: Internet Explorer is not supported due to modern CSS and JavaScript features.

**Troubleshooting**
Icons Not Showing
Problem: Font Awesome icons don't display
Solution:

Check internet connectivity (CDN required)
Verify Font Awesome CDN link in HTML <head>
Check browser console for network errors
Try hard refresh (Ctrl+Shift+R)

Old Content Displaying
Problem: Changes not appearing after editing files
Solution:

Hard refresh browser (Ctrl+Shift+R / Cmd+Shift+R)
Clear browser cache
Ensure file was saved properly
Check file path is correct

JavaScript Errors
Problem: Console shows errors, features not working
Solution:

Open DevTools (F12) → Console tab
Note the error message and line number
Check index.js at indicated line
Verify all IDs and classes match between HTML and JS
Ensure all required elements exist in HTML

Modal Won't Open
Problem: Clicking property cards doesn't open modal
Solution:

Check console for JavaScript errors
Verify openModal() function exists in index.js
Ensure property id is correct
Check if modal HTML exists in page
Verify onclick attribute on property cards

Styling Issues
Problem: Layout broken or styles not applying
Solution:

Verify index.css is linked in HTML
Check CSS file path is correct
Clear browser cache
Inspect element in DevTools to see applied styles
Check for CSS syntax errors

Properties Not Displaying
Problem: Property grid is empty
Solution:

Check properties array in index.js
Verify grid container ID matches JavaScript
Look for console errors
Ensure displayProperties() is called
Check if script is loaded after DOM


**License**
This project is open source and available for educational and portfolio purposes.
Assets:

Property images from Unsplash (free to use)
Icons from Font Awesome (free tier)

Usage:

Feel free to use this project for learning
Customize for your own portfolio
Not for direct commercial use without proper licensing


**Author**
Created by Damilola as a portfolio project showcasing modern web development skills.
Contact:

Email: abdullateefdamilola02@gmail.com
GitHub: bigrobzin.github.io


**Contributing**
Contributions, issues, and feature requests are welcome!

Fork the project
Create your feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request


**Quick Tips**
For Developers:

Keep IDs and classes consistent between HTML and JavaScript
Use browser DevTools for debugging
Test responsive design at different breakpoints
Validate forms before expanding functionality

For Designers:

Color scheme is in CSS custom properties
Grid layouts use CSS Grid and Flexbox
Animations defined in keyframes at bottom of CSS
Responsive breakpoints clearly marked

For Content Editors:

Property data in index.js → properties array
Page content in respective HTML files
Images can be replaced with any valid URLs
Maintain consistent data structure when adding properties


**Support**
For questions or support:

Check the Troubleshooting section
Review inline code comments
Open an issue on GitHub
Contact via email


Note: This is a frontend demonstration project. All property listings, bookings, and information are simulated for demonstration purposes only. For production use, integrate with a proper backend system for data persistence, user authentication, and payment processing.

