// ===================================
// DATA - PROPERTIES
// ===================================

const properties = [
    {
        id: 1,
        title: "Skyline Penthouse Suite",
        location: "Ikoyi, Lagos",
        bedrooms: 3,
        bathrooms: 3,
        guests: 6,
        price: 85000,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
        type: "penthouse",
        featured: true,
        description: "Experience unparalleled luxury in this stunning penthouse with panoramic city views. Floor-to-ceiling windows, modern amenities, and premium finishes throughout.",
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Kitchen", "Gym Access", "Pool", "Security", "Parking", "Balcony", "City View"]
    },
    {
        id: 2,
        title: "Modern Waterfront Apartment",
        location: "Lekki Phase 1, Lagos",
        bedrooms: 2,
        bathrooms: 2,
        guests: 4,
        price: 55000,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
        type: "2bed",
        featured: true,
        description: "Elegant waterfront living with breathtaking ocean views. This contemporary apartment offers luxury and comfort in a prime location.",
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Kitchen", "Pool", "Security", "Parking", "Balcony", "Ocean View"]
    },
    {
        id: 3,
        title: "Cozy Studio Loft",
        location: "Victoria Island, Lagos",
        bedrooms: 1,
        bathrooms: 1,
        guests: 2,
        price: 35000,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
        type: "1bed",
        featured: false,
        description: "Perfect for solo travelers or couples. This charming studio offers all the essentials with a touch of elegance.",
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Kitchenette", "Security", "Parking"]
    },
    {
        id: 4,
        title: "Executive 3-Bedroom Villa",
        location: "Banana Island, Lagos",
        bedrooms: 3,
        bathrooms: 4,
        guests: 8,
        price: 120000,
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
        type: "3bed",
        featured: true,
        description: "Ultimate luxury in an exclusive neighborhood. Spacious villa with private amenities and world-class service.",
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Full Kitchen", "Private Pool", "Gym", "Security", "Parking", "Garden", "Chef Service"]
    },
    {
        id: 5,
        title: "Contemporary 2-Bed Duplex",
        location: "Ajah, Lagos",
        bedrooms: 2,
        bathrooms: 2,
        guests: 4,
        price: 45000,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
        type: "2bed",
        featured: false,
        description: "Modern duplex with stylish interiors and convenient access to major attractions. Perfect for families and groups.",
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Kitchen", "Security", "Parking", "Balcony"]
    },
    {
        id: 6,
        title: "Luxury Garden Apartment",
        location: "Ikeja GRA, Lagos",
        bedrooms: 2,
        bathrooms: 2,
        guests: 4,
        price: 48000,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
        type: "2bed",
        featured: false,
        description: "Serene garden setting with premium finishes. A peaceful retreat in the heart of the city.",
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Kitchen", "Garden", "Security", "Parking"]
    }
];

const allProperties = [
    ...properties,
    {
        id: 7,
        title: "Executive City View Apartment",
        location: "Victoria Island, Lagos",
        bedrooms: 2,
        bathrooms: 2,
        guests: 4,
        price: 52000,
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
        type: "2bed",
        featured: false,
        description: "Stylish apartment with stunning city views, located in the heart of Victoria Island's business district.",
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Kitchen", "Gym Access", "Security", "Parking", "Balcony"]
    },
    {
        id: 8,
        title: "Luxury Beachfront Villa",
        location: "Lekki, Lagos",
        bedrooms: 4,
        bathrooms: 4,
        guests: 10,
        price: 150000,
        image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800&h=600&fit=crop",
        type: "3bed",
        featured: true,
        description: "Exclusive beachfront property with private access to the beach. Perfect for large groups and special occasions.",
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Full Kitchen", "Private Pool", "Beach Access", "Security", "Parking", "Garden"]
    },
    {
        id: 9,
        title: "Modern Studio Apartment",
        location: "Ikeja, Lagos",
        bedrooms: 1,
        bathrooms: 1,
        guests: 2,
        price: 30000,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
        type: "1bed",
        featured: false,
        description: "Compact and efficient studio apartment perfect for business travelers or couples.",
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Kitchenette", "Security", "Parking"]
    },
    {
        id: 10,
        title: "Premium 3-Bedroom Apartment",
        location: "Ikoyi, Lagos",
        bedrooms: 3,
        bathrooms: 3,
        guests: 6,
        price: 95000,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
        type: "3bed",
        featured: true,
        description: "Spacious apartment in exclusive Ikoyi neighborhood with premium amenities and services.",
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Kitchen", "Pool", "Gym", "Security", "Parking", "Balcony"]
    }
];

// Make allProperties globally available
window.allProperties = allProperties;

// ===================================
// DISPLAY FUNCTIONS
// ===================================

// Display Properties (Index Page - Featured/Limited)
function displayProperties(propertiesToShow = properties) {
    const grid = document.getElementById('properties-grid');
    if (!grid) return;

    grid.innerHTML = propertiesToShow.map(property => `
        <div class="property-card" onclick="openModal(${property.id})">
            <div class="property-image">
                <img src="${property.image}" alt="${property.title}">
                ${property.featured ? '<div class="property-badge">Featured</div>' : ''}
                <button class="favorite-btn" onclick="event.stopPropagation(); toggleFavorite(${property.id})">♡</button>
            </div>
            <div class="property-info">
                <div class="property-location">📍 ${property.location}</div>
                <h3 class="property-title">${property.title}</h3>
                <div class="property-features">
                    <span class="feature">🛏️ ${property.bedrooms} Bed</span>
                    <span class="feature">🚿 ${property.bathrooms} Bath</span>
                    <span class="feature">👥 ${property.guests} Guests</span>
                </div>
                <div class="property-footer">
                    <div class="property-price">
                        ₦${property.price.toLocaleString()} <span>/night</span>
                    </div>
                    <button class="view-btn">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Display All Properties (Properties Page - Full Catalog)
function displayAllProperties(propertiesToShow = allProperties) {
    const grid = document.getElementById('all-properties-grid');
    if (!grid) return;
    
    grid.innerHTML = propertiesToShow.map(property => `
        <div class="property-card" onclick="openModal(${property.id})">
            <div class="property-image">
                <img src="${property.image}" alt="${property.title}">
                ${property.featured ? '<div class="property-badge">Featured</div>' : ''}
                <button class="favorite-btn" onclick="event.stopPropagation(); toggleFavorite(${property.id})">♡</button>
            </div>
            <div class="property-info">
                <div class="property-location">📍 ${property.location}</div>
                <h3 class="property-title">${property.title}</h3>
                <div class="property-features">
                    <span class="feature">🛏️ ${property.bedrooms} Bed</span>
                    <span class="feature">🚿 ${property.bathrooms} Bath</span>
                    <span class="feature">👥 ${property.guests} Guests</span>
                </div>
                <div class="property-footer">
                    <div class="property-price">
                        ₦${property.price.toLocaleString()} <span>/night</span>
                    </div>
                    <button class="view-btn">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===================================
// FILTER FUNCTIONS
// ===================================

// Filter Properties by Type (Index Page)
function filterProperties(type, buttonElement) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (buttonElement) {
        buttonElement.classList.add('active');
    }

    if (type === 'all') {
        displayProperties(properties);
    } else {
        const filtered = properties.filter(p => p.type === type);
        displayProperties(filtered);
    }
}

// Filter Properties by Location
function filterByLocation(location) {
    if (location === 'all' || !location) {
        displayProperties(properties);
    } else {
        const filtered = properties.filter(p => p.location.toLowerCase().includes(location.toLowerCase()));
        displayProperties(filtered);
    }
}

// Filter All Properties (Properties Page)
function filterAllProperties(type) {
    if (type === 'all') {
        displayAllProperties(allProperties);
    } else if (type === 'featured') {
        const filtered = allProperties.filter(p => p.featured === true);
        displayAllProperties(filtered);
    } else {
        const filtered = allProperties.filter(p => p.type === type);
        displayAllProperties(filtered);
    }
}

// ===================================
// MODAL FUNCTIONS
// ===================================

// Open Property Modal
function openModal(id) {
    const property = allProperties.find(p => p.id === id) || properties.find(p => p.id === id);
    if (!property) return;

    document.getElementById('modal-image').src = property.image;
    document.getElementById('modal-body').innerHTML = `
        <h2 class="modal-title">${property.title}</h2>
        <div class="modal-location">📍 ${property.location}</div>
        <p class="modal-description">${property.description}</p>
        
        <h3 style="color: #d4af37; margin-bottom: 20px;">Property Features</h3>
        <div class="property-features" style="margin-bottom: 30px; font-size: 1.1rem;">
            <span class="feature">🛏️ ${property.bedrooms} Bedrooms</span>
            <span class="feature">🚿 ${property.bathrooms} Bathrooms</span>
            <span class="feature">👥 Up to ${property.guests} Guests</span>
        </div>

        <h3 style="color: #d4af37; margin-bottom: 20px;">Amenities</h3>
        <div class="amenities-grid">
            ${property.amenities.map(amenity => `
                <div class="amenity-item">✓ ${amenity}</div>
            `).join('')}
        </div>

        <div class="booking-section">
            <h3 style="color: #fff; margin-bottom: 20px;">Book Your Stay</h3>
            <div class="booking-grid">
                <div class="form-group">
                    <label>Check-in</label>
                    <input type="date" id="modal-checkin" style="width: 100%;" required>
                </div>
                <div class="form-group">
                    <label>Check-out</label>
                    <input type="date" id="modal-checkout" style="width: 100%;" required>
                </div>
                <button class="book-btn" onclick="completeBooking(${property.id}, ${property.price})">Book Now - ₦${property.price.toLocaleString()}/night</button>
            </div>
        </div>
    `;

    document.getElementById('property-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    document.getElementById('property-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ===================================
// BOOKING FUNCTIONS
// ===================================

// Complete Booking
function completeBooking(propertyId, pricePerNight) {
    const checkin = document.getElementById('modal-checkin').value;
    const checkout = document.getElementById('modal-checkout').value;

    if (!checkin || !checkout) {
        alert('Please select both check-in and check-out dates');
        return;
    }

    if (checkin >= checkout) {
        alert('Check-out date must be after check-in date');
        return;
    }

    const nights = Math.ceil((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * pricePerNight;

    alert(`Booking confirmed!\n\nProperty ID: ${propertyId}\nNights: ${nights}\nTotal: ₦${totalPrice.toLocaleString()}\n\nProceeding to payment...`);
    closeModal();
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Toggle Favorite
function toggleFavorite(id) {
    const btn = event.target;
    btn.textContent = btn.textContent === '♡' ? '♥' : '♡';
    btn.style.color = btn.textContent === '♥' ? '#d4af37' : '#fff';
}

// Search Form Handler
function handleSearch(formId, searchInputId, checkinId, checkoutId, guestsId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const location = document.getElementById(searchInputId)?.value;
        const checkin = document.getElementById(checkinId)?.value;
        const checkout = document.getElementById(checkoutId)?.value;
        const guests = document.getElementById(guestsId)?.value;

        if (!location || !checkin || !checkout) {
            alert('Please fill in all search fields');
            return;
        }

        if (checkin >= checkout) {
            alert('Check-out date must be after check-in date');
            return;
        }

        // Filter by location
        filterByLocation(location);

        alert(`Searching for ${guests} guest(s) in ${location} from ${checkin} to ${checkout}`);
    });
}

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // === INDEX PAGE ===
    // Display properties on index page
    if (document.getElementById('properties-grid')) {
        displayProperties();
    }

    // Attach filter button listeners (index page)
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const filterType = btn.getAttribute('data-filter');
            filterProperties(filterType, btn);
        });
    });

    // Search form handling for index page
    handleSearch('search-form', 'location-input', 'checkin', 'checkout', 'guests');

    // === PROPERTIES PAGE ===
    // Display all properties on properties page
    if (document.getElementById('all-properties-grid')) {
        displayAllProperties();
    }

    // Properties filter buttons (properties page)
    document.querySelectorAll('.properties-filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.properties-filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');
            filterAllProperties(filter);
        });
    });

    // Search form handling for properties page
    handleSearch('properties-search-form', 'properties-location-input', 'properties-checkin', 'properties-checkout', 'properties-guests');

    // === CONTACT PAGE ===
    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // === COMMON FUNCTIONALITY ===
    // Setup list property button
    const listBtn = document.querySelector('.cta-btn');
    if (listBtn) {
        listBtn.addEventListener('click', () => {
            window.location.href = 'list-property.html';
        });
    }

    // Setup date inputs - set minimum to today
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.min = today;
    });

    // Pagination buttons
    document.querySelectorAll('.page-btn').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            console.log('Page:', index + 1);
        });
    });

    // Location filter links in footer
    document.querySelectorAll('a[href*="location="]').forEach(link => {
        link.addEventListener('click', (e) => {
            if (window.location.pathname.includes('properties')) {
                e.preventDefault();
                const locationParam = new URL(link.href).searchParams.get('location');
                filterByLocation(locationParam);
            }
        });
    });

    // === MODAL EVENT LISTENERS ===
    // Close modal button
    setTimeout(function() {
        const closeModalBtn = document.getElementById('close-modal');
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                closeModal();
            });
        }

        // Close modal on background click
        const modal = document.getElementById('property-modal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target.id === 'property-modal') {
                    closeModal();
                }
            });
        }

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const modal = document.getElementById('property-modal');
                if (modal && modal.classList.contains('active')) {
                    closeModal();
                }
            }
        });
    }, 100);
});
        document.querySelector('.file-upload').addEventListener('click', function() {
            document.getElementById('property-images').click();
        });

        // Form submission
        document.getElementById('list-property-form').addEventListener('submit', function(e) {
            e.preventDefault();

            // Collect form data
            const propertyData = {
                title: document.getElementById('property-title').value,
                description: document.getElementById('property-description').value,
                address: document.getElementById('property-address').value,
                location: document.getElementById('property-location').value,
                bedrooms: document.getElementById('bedrooms').value,
                bathrooms: document.getElementById('bathrooms').value,
                maxGuests: document.getElementById('max-guests').value,
                type: document.getElementById('property-type').value,
                pricePerNight: document.getElementById('price-per-night').value,
                cleaningFee: document.getElementById('cleaning-fee').value,
                securityDeposit: document.getElementById('security-deposit').value,
                owner: {
                    name: document.getElementById('owner-name').value,
                    email: document.getElementById('owner-email').value,
                    phone: document.getElementById('owner-phone').value
                }
            };

            // Get selected amenities
            const amenities = [];
            document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked').forEach(checkbox => {
                amenities.push(checkbox.value);
            });
            propertyData.amenities = amenities;

            // For now, show success message (in production, send to server)
            alert('Thank you for listing your property! Our team will review it and get back to you within 48 hours.');
            console.log('Property Data:', propertyData);
            
            // Reset form
            this.reset();
        });
        
// FAQ Accordion
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', function() {
                const faqItem = this.parentElement;
                faqItem.classList.toggle('active');
            });
        });