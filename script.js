// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu && menuToggle) {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Create WhatsApp message
        const whatsappMessage = `*New Contact Form Submission*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Phone:* ${phone}%0A*Subject:* ${subject}%0A*Message:* ${message}`;
        
        // Redirect to WhatsApp
        window.open(`https://wa.me/917275980320?text=${whatsappMessage}`, '_blank');
        
        // Show success message
        alert('Thank you! Your message has been sent. We will get back to you soon.');
        contactForm.reset();
    });
}

// Order Form Submission
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(orderForm);
        const name = formData.get('customerName');
        const phone = formData.get('customerPhone');
        const email = formData.get('customerEmail');
        const address = formData.get('deliveryAddress');
        const orderDetails = formData.get('orderDetails');
        const deliveryDate = formData.get('deliveryDate');
        const specialInstructions = formData.get('specialInstructions');
        
        // Get selected items
        const selectedItems = [];
        const checkboxes = orderForm.querySelectorAll('input[name="items"]:checked');
        checkboxes.forEach(checkbox => {
            selectedItems.push(checkbox.value);
        });
        
        // Create WhatsApp message
        let whatsappMessage = `*New Order*%0A%0A*Customer Details:*%0AName: ${name}%0APhone: ${phone}`;
        
        if (email) {
            whatsappMessage += `%0AEmail: ${email}`;
        }
        
        whatsappMessage += `%0A%0A*Delivery Address:*%0A${address.replace(/\n/g, '%0A')}`;
        
        if (selectedItems.length > 0) {
            whatsappMessage += `%0A%0A*Selected Items:*%0A${selectedItems.join('%0A')}`;
        }
        
        whatsappMessage += `%0A%0A*Order Details:*%0A${orderDetails.replace(/\n/g, '%0A')}`;
        
        if (deliveryDate) {
            whatsappMessage += `%0A%0A*Preferred Delivery Date:* ${deliveryDate}`;
        }
        
        if (specialInstructions) {
            whatsappMessage += `%0A%0A*Special Instructions:*%0A${specialInstructions.replace(/\n/g, '%0A')}`;
        }
        
        // Redirect to WhatsApp
        window.open(`https://wa.me/917275980320?text=${whatsappMessage}`, '_blank');
        
        // Show success message
        alert('Thank you for your order! We will contact you shortly to confirm.');
        orderForm.reset();
    });
}

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.item-card, .feature-card, .value-card, .method-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Set minimum date for delivery date picker
const deliveryDateInput = document.getElementById('deliveryDate');
if (deliveryDateInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];
    deliveryDateInput.setAttribute('min', minDate);
}
