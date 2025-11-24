// News data
const newsData = [
    {
        id: 1,
        title: "Global Markets React to New Economic Policies",
        excerpt: "Financial markets worldwide showed significant movement following the announcement of new fiscal measures.",
        category: "Business",
        author: "Michael Chen",
        date: "May 14, 2023",
        color: "#4a6fa5"
    },
    {
        id: 2,
        title: "Breakthrough in Renewable Energy Storage",
        excerpt: "Scientists develop new battery technology that could revolutionize how we store solar and wind energy.",
        category: "Technology",
        author: "Dr. Elena Rodriguez",
        date: "May 13, 2023",
        color: "#6bbf59"
    },
    {
        id: 3,
        title: "Major Sports League Announces Expansion Teams",
        excerpt: "The league commissioner confirmed plans to add four new franchises over the next two years.",
        category: "Sports",
        author: "James Wilson",
        date: "May 12, 2023",
        color: "#e74c3c"
    },
    {
        id: 4,
        title: "New Study Reveals Benefits of Mediterranean Diet",
        excerpt: "Research confirms significant health improvements for participants following traditional Mediterranean eating patterns.",
        category: "Health",
        author: "Dr. Sophia Kim",
        date: "May 11, 2023",
        color: "#9b59b6"
    },
    {
        id: 5,
        title: "Film Festival Announces Lineup for Summer Event",
        excerpt: "The prestigious festival revealed its selection of international films competing for top honors.",
        category: "Entertainment",
        author: "Olivia Martin",
        date: "May 10, 2023",
        color: "#e67e22"
    },
    {
        id: 6,
        title: "Climate Summit Reaches Historic Agreement",
        excerpt: "World leaders commit to ambitious carbon reduction targets at the conclusion of the global conference.",
        category: "World",
        author: "Thomas Wright",
        date: "May 9, 2023",
        color: "#3498db"
    }
];

// DOM elements
const newsGrid = document.getElementById('news-grid');

// Function to create news cards
function createNewsCard(article) {
    return `
        <div class="news-card">
            <div class="card-image" style="background: linear-gradient(135deg, ${article.color} 0%, ${darkenColor(article.color, 20)} 100%);"></div>
            <div class="card-content">
                <span class="card-category">${article.category}</span>
                <h3 class="card-title">${article.title}</h3>
                <p class="card-excerpt">${article.excerpt}</p>
                <div class="card-meta">
                    <span class="author">By ${article.author}</span>
                    <span class="date">${article.date}</span>
                </div>
            </div>
        </div>
    `;
}

// Helper function to darken colors
function darkenColor(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

// Populate news grid
function populateNewsGrid() {
    newsGrid.innerHTML = '';
    newsData.forEach(article => {
        newsGrid.innerHTML += createNewsCard(article);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    populateNewsGrid();
    
    // Add animation to cards when they come into view
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Apply animation to news cards after they're loaded
    setTimeout(() => {
        const newsCards = document.querySelectorAll('.news-card');
        newsCards.forEach((card, index) => {
            card.style.opacity = 0;
            card.style.transform = 'translateY(20px)';
            card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
            observer.observe(card);
        });
    }, 100);
});