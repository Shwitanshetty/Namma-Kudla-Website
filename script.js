// js/script.js

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Placeholder Data for the Blog ---
    // NOTE: This data powers the featured section (index.html), the main blog, 
    // and the sidebar (blog.html).
    const blogData = [
        { 
            id: 1, 
            title: "The Ultimate Kudla Food Guide: Ghee Roast & Kori Rotti", 
            category: "Food", 
            tags: ["local", "cuisine", "mangalore", "ghee-roast"], 
            author: "Ravi K.", 
            date: "2025-10-01", 
            image: 'https://placehold.co/600x400/805D3D/white?text=Kori+Rotti', 
            snippet: 'A deep dive into the legendary spicy and flavorful delicacies that define Mangalorean cuisine. We trace the origins of Chicken Ghee Roast and provide a map to the best local joints.' 
        },
        { 
            id: 2, 
            title: "Tannirbhavi Beach: Escape the Crowd for the Perfect Sunset", 
            category: "Destinations", 
            tags: ["beach", "sunset", "serene", "coastal"], 
            author: "Priya S.", 
            date: "2025-09-25", 
            image: 'https://placehold.co/600x400/1D4E89/white?text=Tannirbhavi+Beach', 
            snippet: 'A detailed guide on reaching this serene spot via ferry, finding the lighthouse, and the best photography tips for capturing the incredible Arabian Sea sunset.' 
        },
        { 
            id: 3, 
            title: "Kadri Manjunath Temple: A Thousand Years of History", 
            category: "Culture", 
            tags: ["temple", "history", "architecture", "spiritual"], 
            author: "Deepak H.", 
            date: "2025-09-18", 
            image: 'https://placehold.co/600x400/774433/white?text=Kadri+Temple', 
            snippet: 'Uncover the ancient history, unique architecture, and spiritual significance of the Kadri Manjunath Temple. Learn about the Lokeshwara statue and the stunning laterite structure.' 
        },
        { 
            id: 4, 
            title: "Day Trip to Udupi: A Spiritual and Coastal Journey", 
            category: "Destinations", 
            tags: ["daytrip", "udupi", "spiritual", "matha"], 
            author: "Ravi K.", 
            date: "2025-09-10", 
            image: 'https://placehold.co/600x400/E89D00/white?text=Udupi+Trip', 
            snippet: 'Everything you need to plan a comprehensive day trip to Udupi, focusing on the cultural significance of the Sri Krishna Matha and the nearby pristine beaches.' 
        },
        { 
            id: 5, 
            title: "Panambur Beach Festival: Boat Races and Culture", 
            category: "Events", 
            tags: ["beach", "festival", "culture", "sport"], 
            author: "Aisha M.", 
            date: "2025-08-05", 
            image: 'https://placehold.co/600x400/9C5454/white?text=Panambur+Festival', 
            snippet: 'A look at the exhilarating annual festival. Detailed schedules, safety tips for viewing water sports, and interviews with local fishermen about the tradition.' 
        },
        { 
            id: 10, 
            title: "Kudroli Gokarnath Temple: Dravidian Splendor & Dasara", 
            category: "Culture", 
            tags: ["temple", "spiritual", "dasara", "gokarnath"], 
            author: "Deepak H.", 
            date: "2025-04-10", 
            image: 'https://placehold.co/600x400/AD9E68/white?text=Gokarnath+Temple', 
            snippet: 'An in-depth look at the Gokarnath Temple, its social history, and the spectacular illumination display during the annual Mangalore Dasara festivities.' 
        },
    ];

    // --- 2. Element Selectors ---
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    // Blog page elements
    const blogContainer = document.getElementById('blog-posts-container');
    const filterSelect = document.getElementById('category-filter');
    const sidebarRecentPostsContainer = document.getElementById('sidebar-recent-posts');
    
    // Home page elements
    const featuredContainer = document.getElementById('featured-posts-container');

    // --- 3. Mobile Navigation Toggle ---
    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    // --- 4. Blog Post Rendering Functions (Used on blog.html) ---

    // Function to render main blog posts
    const renderMainPosts = (posts) => {
        if (!blogContainer) return; 
        
        blogContainer.innerHTML = ''; 
        if (posts.length === 0) { 
            blogContainer.innerHTML = '<p class="card-background" style="padding: 20px; text-align: center;">No deep-dive posts found in this category. Try another filter!</p>'; 
            return; 
        }

        // Sort posts by date for consistency (newest first)
        const sortedPosts = posts.sort((a, b) => new Date(b.date) - new Date(a.date));

        sortedPosts.forEach(post => {
            const article = document.createElement('article');
            article.className = 'blog-post-card card-background'; 
            
            // FIX 1: Use template literals for dynamic HTML structure with links
            article.innerHTML = `
                <a href="post.html?id=${post.id}" class="image-link">
                    <img src="${post.image}" alt="${post.title}" loading="lazy">
                </a>
                <h3><a href="post.html?id=${post.id}">${post.title}</a></h3>
                <p class="post-meta">By ${post.author} on ${post.date} | Category: <strong>${post.category}</strong></p>
                <p>${post.snippet}</p>
                <p>Tags: ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join(' ')}</p>
                <p><a href="post.html?id=${post.id}" class="btn btn-primary">Read Full Deep-Dive Story</a></p>
            `;
            blogContainer.appendChild(article);
        });
    };

    // Function to render sidebar recent posts
    const renderSidebarRecentPosts = (posts) => {
        if (!sidebarRecentPostsContainer) return;

        sidebarRecentPostsContainer.innerHTML = '';
        // Get the 4 most recent posts
        const recentPosts = posts.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4); 

        recentPosts.forEach(post => {
            const div = document.createElement('div');
            div.className = 'sidebar-recent-post';
            // FIX 2: Ensure correct use of template literals for image source and link
            div.innerHTML = `
                <a href="post.html?id=${post.id}">
                    <img src="${post.image}" alt="${post.title} thumbnail" loading="lazy">
                </a>
                <div>
                    <a href="post.html?id=${post.id}">${post.title}</a>
                    <small>${post.category}</small>
                </div>
            `;
            sidebarRecentPostsContainer.appendChild(div);
        });
    };

    // --- 5. Dynamic Content Loading for blog.html ---
    if (blogContainer) { 
        renderMainPosts(blogData);
        renderSidebarRecentPosts(blogData);
        
        // Add event listener for the category filter
        if (filterSelect) { 
            filterSelect.addEventListener('change', (e) => {
                const selectedCategory = e.target.value;
                const filteredPosts = (selectedCategory === 'all') 
                    ? blogData 
                    : blogData.filter(post => post.category === selectedCategory);
                renderMainPosts(filteredPosts);
            });
        }
    }

    // --- 6. Home Page Featured Posts Update (for index.html) ---
    if (featuredContainer) {
        // Get the 3 most recent posts
        const featuredPosts = blogData.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
        const featureCards = featuredContainer.querySelectorAll('.post-card');

        featureCards.forEach((card, index) => {
            const postData = featuredPosts[index];
            const postImage = card.querySelector('.post-image');
            const postLink = card.querySelector('a:last-child');
            
            if (postData && postImage && postLink) {
                // Truncate snippet for card view
                const truncatedSnippet = postData.snippet.substring(0, 70) + '...';
                
                postImage.src = postData.image;
                postImage.alt = postData.title;
                card.querySelector('h4').textContent = postData.title;
                card.querySelector('p').textContent = truncatedSnippet; 
                
                // Update the Read More link to point to the correct post ID
                postLink.href = `post.html?id=${postData.id}`;
            }
        });
    }
    
    // --- 7. Reusable Form Submission Handling ---
    const handleFormSubmit = (formSelector, successMessage) => {
        const form = document.querySelector(formSelector);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert(successMessage);
                form.reset();
            });
        }
    };

    // Handle Newsletter form submission (present on index.html)
    handleFormSubmit('.newsletter-form', "Thanks! Your exclusive Kudla deep-dive updates are on the way!");
    
    // You would add a handler for the contact form if contact.html were provided, e.g.:
    // handleFormSubmit('#contact-form', "Thank you! Your message has been sent.");
});