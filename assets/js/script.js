// ===========================
// Happy Colab - Main Script
// ===========================

// Sample researcher data
const researchers = [
    {
        id: 1,
        name: "Dr. Sarah Mitchell",
        role: "Principal Investigator",
        bio: "Leading researcher in AI and machine learning with 15+ years of experience.",
        expertise: ["AI", "ML", "Deep Learning"],
        status: "active",
        projects: ["Project Alpha", "Project Gamma"]
    },
    {
        id: 2,
        name: "Prof. James Chen",
        role: "Co-Investigator",
        bio: "Expert in environmental science and sustainable development initiatives.",
        expertise: ["Sustainability", "Environmental Science", "Data Analytics"],
        status: "active",
        projects: ["Project Beta"]
    },
    {
        id: 3,
        name: "Dr. Emma Rodriguez",
        role: "Research Scientist",
        bio: "Specialized in biomedical research and clinical data methodologies.",
        expertise: ["Biomedical", "Clinical Data", "Statistics"],
        status: "active",
        projects: ["Project Gamma"]
    },
    {
        id: 4,
        name: "Dr. Michael Zhang",
        role: "Senior Researcher",
        bio: "Focuses on machine learning applications and neural network optimization.",
        expertise: ["Neural Networks", "Optimization", "Computer Vision"],
        status: "active",
        projects: ["Project Alpha"]
    },
    {
        id: 5,
        name: "Dr. Lisa Thompson",
        role: "Research Associate",
        bio: "Passionate about renewable energy and climate action research.",
        expertise: ["Renewable Energy", "Climate Science", "Data Modeling"],
        status: "active",
        projects: ["Project Beta"]
    },
    {
        id: 6,
        name: "Dr. Ahmed Hassan",
        role: "Postdoctoral Fellow",
        bio: "Developing innovative solutions in healthcare technology and AI.",
        expertise: ["Healthcare Tech", "AI Applications", "Python"],
        status: "active",
        projects: ["Project Gamma"]
    }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Load researchers if on researchers page
    const researchersContainer = document.getElementById('researchersContainer');
    if (researchersContainer) {
        renderResearcherCards();
    }
    
    initializeScrollAnimations();
});

// Render researcher cards
function renderResearcherCards() {
    const container = document.getElementById('researchersContainer');
    
    if (!container) return;

    container.innerHTML = researchers.map(researcher => `
        <div class="researcher-card" data-researcher-id="${researcher.id}">
            <div class="researcher-avatar">
                ${getInitials(researcher.name)}
            </div>
            <div class="researcher-info">
                <h3>${researcher.name}</h3>
                <p class="researcher-role">${researcher.role}</p>
                <p class="researcher-bio">${researcher.bio}</p>
                <div class="researcher-expertise">
                    ${researcher.expertise.map(exp => `<span class="expertise-tag">${exp}</span>`).join('')}
                </div>
                <div class="researcher-status">
                    <span class="status-badge"></span>
                    <span>${researcher.status === 'active' ? 'Active' : 'Inactive'}</span>
                </div>
            </div>
        </div>
    `).join('');

    // Add click handlers to cards
    document.querySelectorAll('.researcher-card').forEach(card => {
        card.addEventListener('click', function() {
            const researcherId = this.dataset.researcherId;
            showResearcherDetails(researcherId);
        });
    });
}

// Get initials from name
function getInitials(name) {
    const parts = name.split(' ');
    return parts.map(part => part.charAt(0)).join('').toUpperCase();
}

// Show researcher details
function showResearcherDetails(researcherId) {
    const researcher = researchers.find(r => r.id == researcherId);
    if (researcher) {
        console.log('Researcher Details:', researcher);
        console.log(`${researcher.name}'s projects: ${researcher.projects.join(', ')}`);
    }
}

// Handle contact form submission
function handleContactSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Show success message
    alert('Thank you for your inquiry! We will get back to you soon.');
    form.reset();
}

// Smooth scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.project-card, .researcher-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Log initialization
console.log('Happy Colab Portfolio loaded successfully!');
console.log(`Total Researchers: ${researchers.length}`);
