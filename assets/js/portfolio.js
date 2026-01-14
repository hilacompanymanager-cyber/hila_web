// Portfolio page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializePortfolioFilters();
    initializeProjectModal();
    initializeLoadMore();
});

// Portfolio filtering functionality
function initializePortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                const category = item.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.classList.add('fade-in');
                } else {
                    item.style.display = 'none';
                    item.classList.remove('fade-in');
                }
            });
        });
    });
}

// Project modal functionality
function initializeProjectModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = modal.querySelector('.modal-close');
    
    // Close modal events
    closeBtn.addEventListener('click', closeProjectModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeProjectModal();
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeProjectModal();
        }
    });
}

function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const projects = getProjectData();
    const project = projects.find(p => p.id === projectId);
    
    if (!project) return;
    
    // Populate modal content
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalImage').src = project.image;
    document.getElementById('modalImage').alt = project.title;
    document.getElementById('modalDescription').textContent = project.description;
    document.getElementById('modalCategory').textContent = project.category;
    document.getElementById('modalArea').textContent = project.area;
    document.getElementById('modalDuration').textContent = project.duration;
    document.getElementById('modalClient').textContent = project.client;
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Load more functionality
function initializeLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    let currentPage = 1;
    const itemsPerPage = 9;
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            loadMoreProjects();
            currentPage++;
            
            // Hide button after loading all projects
            if (currentPage >= 3) {
                loadMoreBtn.style.display = 'none';
            }
        });
    }
}

function loadMoreProjects() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    const additionalProjects = getAdditionalProjects();
    
    additionalProjects.forEach(project => {
        const projectElement = createProjectElement(project);
        portfolioGrid.appendChild(projectElement);
        
        // Animate in
        setTimeout(() => {
            projectElement.classList.add('fade-in');
        }, 100);
    });
}

function createProjectElement(project) {
    const div = document.createElement('div');
    div.className = 'portfolio-item';
    div.dataset.category = project.category;
    
    div.innerHTML = `
        <img src="${project.image}" alt="${project.title}" class="portfolio-image">
        <div class="portfolio-overlay">
            <div>
                <h4>${project.title}</h4>
                <p>${project.description}</p>
                <div class="portfolio-meta">
                    <span class="category">${project.category}</span>
                    <span class="area">${project.area}</span>
                </div>
                <button class="btn btn-primary btn-sm" onclick="openProjectModal(${project.id})">View Details</button>
            </div>
        </div>
    `;
    
    return div;
}

// Project data
function getProjectData() {
    return [
        {
            id: 1,
            title: "Modern Apartment Renovation",
            category: "Residential",
            area: "120 sqm",
            duration: "6 weeks",
            client: "Private Client",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=400&fit=crop",
            description: "Complete transformation of a 120sqm apartment with contemporary design elements, featuring open-plan living, modern kitchen, and sophisticated bedroom suites."
        },
        {
            id: 2,
            title: "Luxury Hotel Lobby",
            category: "Hotel",
            area: "500 sqm",
            duration: "12 weeks",
            client: "Grand Hotel Chain",
            image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&h=400&fit=crop",
            description: "Elegant hotel lobby design with modern touches and premium materials, creating a welcoming atmosphere for guests with sophisticated lighting and furniture."
        },
        {
            id: 3,
            title: "Corporate Office Space",
            category: "Office",
            area: "800 sqm",
            duration: "10 weeks",
            client: "Tech Corporation",
            image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop",
            description: "Modern office design focused on productivity and collaboration, featuring flexible workspaces, meeting rooms, and recreational areas for employee wellbeing."
        },
        {
            id: 4,
            title: "Fashion Retail Store",
            category: "Commercial",
            area: "200 sqm",
            duration: "8 weeks",
            client: "Fashion Brand",
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
            description: "Contemporary retail space design with focus on customer experience, featuring innovative display systems and strategic lighting to showcase products."
        },
        {
            id: 5,
            title: "Luxury Villa Interior",
            category: "Residential",
            area: "350 sqm",
            duration: "16 weeks",
            client: "Private Villa Owner",
            image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop",
            description: "Sophisticated villa design combining classic and modern elements, featuring grand living spaces, elegant dining areas, and luxurious master suites."
        },
        {
            id: 6,
            title: "Presidential Hotel Suite",
            category: "Hotel",
            area: "150 sqm",
            duration: "8 weeks",
            client: "Luxury Hotel",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
            description: "Luxurious hotel suite with panoramic city views, featuring premium furnishings, marble bathrooms, and state-of-the-art amenities for VIP guests."
        },
        {
            id: 7,
            title: "Tech Startup Office",
            category: "Office",
            area: "300 sqm",
            duration: "6 weeks",
            client: "Tech Startup",
            image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&h=400&fit=crop",
            description: "Creative and flexible workspace designed for innovation, featuring collaborative areas, quiet zones, and recreational spaces to foster creativity."
        },
        {
            id: 8,
            title: "Fine Dining Restaurant",
            category: "Commercial",
            area: "250 sqm",
            duration: "12 weeks",
            client: "Restaurant Group",
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
            description: "Elegant restaurant interior with warm ambiance, featuring sophisticated lighting, premium materials, and carefully designed seating arrangements."
        },
        {
            id: 9,
            title: "Downtown Penthouse",
            category: "Residential",
            area: "280 sqm",
            duration: "14 weeks",
            client: "Private Client",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop",
            description: "Sophisticated penthouse design with panoramic city views, featuring modern furnishings, premium finishes, and seamless indoor-outdoor living."
        }
    ];
}

function getAdditionalProjects() {
    return [
        {
            id: 10,
            title: "Boutique Hotel Reception",
            category: "hotel",
            area: "80 sqm",
            duration: "4 weeks",
            client: "Boutique Hotel",
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
            description: "Intimate hotel reception design with personalized service focus and elegant contemporary styling."
        },
        {
            id: 11,
            title: "Medical Office Interior",
            category: "office",
            area: "150 sqm",
            duration: "5 weeks",
            client: "Medical Practice",
            image: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=600&h=400&fit=crop",
            description: "Professional medical office design prioritizing patient comfort and efficient workflow."
        },
        {
            id: 12,
            title: "Luxury Apartment Complex",
            category: "residential",
            area: "2000 sqm",
            duration: "20 weeks",
            client: "Property Developer",
            image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&h=400&fit=crop",
            description: "High-end apartment complex with premium amenities and sophisticated interior design throughout."
        }
    ];
}

// Add modal styles
const modalStyles = `
.modal {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
    z-index: 10000;
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
}

.modal.active {
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 1;
}

.modal-content {
    background-color: var(--white);
    border-radius: var(--radius-lg);
    max-width: 800px;
    width: 90%;
    max-height: 90%;
    overflow-y: auto;
    transform: scale(0.9);
    transition: transform 0.3s ease-in-out;
}

.modal.active .modal-content {
    transform: scale(1);
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--spacing-lg);
    border-bottom: 1px solid var(--gray-200);
}

.modal-close {
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: var(--gray-500);
    transition: color var(--transition-fast);
}

.modal-close:hover {
    color: var(--gray-700);
}

.modal-body {
    padding: var(--spacing-lg);
}

.modal-image {
    width: 100%;
    height: 300px;
    object-fit: cover;
    border-radius: var(--radius-md);
    margin-bottom: var(--spacing-lg);
}

.project-info {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--spacing-md);
    margin-top: var(--spacing-lg);
}

.info-item {
    padding: var(--spacing-md);
    background-color: var(--gray-50);
    border-radius: var(--radius-md);
}

.portfolio-filters {
    margin-bottom: var(--spacing-xl);
}

.filter-btn {
    background: none;
    border: 2px solid var(--gray-300);
    padding: var(--spacing-sm) var(--spacing-lg);
    margin: 0 var(--spacing-sm);
    border-radius: var(--radius-md);
    cursor: pointer;
    transition: all var(--transition-fast);
    font-weight: var(--font-weight-medium);
}

.filter-btn:hover,
.filter-btn.active {
    border-color: var(--primary-blue);
    background-color: var(--primary-blue);
    color: var(--white);
}

.portfolio-meta {
    display: flex;
    gap: var(--spacing-md);
    margin: var(--spacing-sm) 0;
}

.portfolio-meta span {
    background-color: rgba(255, 255, 255, 0.2);
    padding: var(--spacing-xs) var(--spacing-sm);
    border-radius: var(--radius-sm);
    font-size: 0.875rem;
    text-transform: capitalize;
}

@media (max-width: 768px) {
    .modal-content {
        width: 95%;
        margin: var(--spacing-md);
    }
    
    .filter-btn {
        margin: var(--spacing-xs);
        padding: var(--spacing-xs) var(--spacing-md);
        font-size: 0.875rem;
    }
    
    .project-info {
        grid-template-columns: 1fr;
    }
}
`;

// Add styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);
