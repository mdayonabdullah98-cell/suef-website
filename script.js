/**
 * SUEF Static Website Script
 */

// --- Data ---
const BLOG_POSTS = [
    {
        id: 1,
        title: "Digital Maturity, Sustainability, and Challenges of CMSMEs in Bangladesh: A Literature Review Validated by Pilot Survey Evidence",
        author: "Omar Faruque, Md. Abdullah, Ayasa Akter Mim",
        date: "March 2025",
        category: "Research",
        content: "The CMSME sector serves as the economic spine of Bangladesh, yet a significant capability gap persists between high-level policy literature and the practical realities faced by entrepreneurs. This study addresses this disconnect by contrasting a systematic literature review with primary empirical evidence from a structured pilot survey of CMSME owners. Utilizing a descriptive research design, the study investigates the convergence and divergence between theoretical frameworks and actual behaviour regarding digital maturity, sustainability, and operational challenges.\n\nThe findings reveal that while internet accessibility is high (98%), digital adoption in this sector is driven primarily by informal usage rather than formal website usage or data processing, as often assumed in policy discussions. The study identifies a market-oriented approach to sustainability in which business owners prioritize selling eco-friendly products.\n\nFinancial management needs and export support challenges are cited as primary barriers. The findings also reveal a significant institutional void, as entrepreneurs rely mainly on self-learning and mentorship rather than formal government support or training programs to address skill gaps.",
        image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=800",
        link: "https://drive.google.com/file/d/1OKGQt58vlivKo0k7zdL8P-yLiHDma73J/view?usp=drivesdk"
    }
];

const EVENTS = [
    {
        id: 1,
        title: "AI Integrated Research Learning Workshop",
        date: "Past Event",
        location: "Stamford University Bangladesh",
        description: "A workshop focused on teaching students how artificial intelligence can assist in academic research and economic analysis.",
        image: "https://scontent.fdac182-1.fna.fbcdn.net/v/t39.30808-6/638705775_1417647193391562_7699066373796661404_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHl_k8sLTn23jmPu-1hZFHKPpoI_1OsqvI-mgj_U6yq8kEpyWWixjl_y-gSqASVRtcD7ypQePOKxQH_B6NkICdh&_nc_ohc=es54E6Ku9l8Q7kNvwEPkT1w&_nc_oc=AdmEtO-FAywNLz2uMePKYpUkCYPJ6hvjgFA9ZQjnDuYtP2kjrnpNY9SpzyB56JMpSxU&_nc_zt=23&_nc_ht=scontent.fdac182-1.fna&_nc_gid=tnNTx5jD1vvSsiaEG4WwYg&_nc_ss=8&oh=00_AfygLMpKGIvWXp04S-SZJUNg1GYqsNuaTRQfprC1XW2OnQ&oe=69B477BF",
        type: 'past',
        fbLink: "https://www.facebook.com/share/p/1APXH3qMYv/"
    },
    {
        id: 2,
        title: "SUEF Iftar Party",
        date: "Past Event",
        location: "Stamford University Bangladesh",
        description: "A social gathering organized by the forum during Ramadan for students and members.",
        image: "https://scontent.fdac182-1.fna.fbcdn.net/v/t39.30808-6/641350210_1423786829444265_5757295349667797687_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHCektqBBkOW7tALwisxikXTRqkYvW2D-RNGqRi9bYP5IRQCeSHS9qH0RpcP0pdB51D-8lKo7d6jxCblsPXtalj&_nc_ohc=5v-anQWxv1kQ7kNvwGoSvpD&_nc_oc=AdmIf3xzYduQ3OKs5L_XhjaRWk13VMoHJOIPVI7EF9cyXh7ATiz-OqDBRqcJXgBDUA0&_nc_zt=23&_nc_ht=scontent.fdac182-1.fna&_nc_gid=B0iEFDCeSeTvT3Rvqupd7Q&_nc_ss=8&oh=00_Afx2AeP7BBPOhOYD2mdTNdbCio68yXb6U0JGnN3IwY4_hA&oe=69B45427",
        type: 'past',
        fbLink: "https://www.facebook.com/share/v/17kAJgYsAn/"
    },
    {
        id: 3,
        title: "Inter-University Case Study Competition",
        date: "Date will be published later",
        location: "Main Auditorium, Stamford University",
        description: "A flagship event where students from across the country analyze complex socio-economic challenges and present innovative, data-backed solutions to a panel of expert judges.",
        image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800",
        type: 'upcoming'
    },
    {
        id: 4,
        title: "National Budget Analysis 2025-26",
        date: "Date will be published later",
        location: "Conference Room, Dept. of Economics",
        description: "An in-depth critical review of the upcoming national budget, focusing on fiscal policies, sectoral allocations, and their long-term impact on the Bangladeshi economy.",
        image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800",
        type: 'upcoming'
    },
    {
        id: 5,
        title: "3rd Economics Carnival",
        date: "Date will be published later",
        location: "Stamford University Campus",
        description: "Our annual celebration of economic thought, featuring guest lectures from renowned economists, interactive policy debates, and networking sessions with industry leaders.",
        image: "https://scontent.fdac182-1.fna.fbcdn.net/v/t39.30808-6/559524343_1197156395770648_6270455683217149569_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeGAbULwAM1VUCftTzK9NP7g8TrJxK4c_23xOsnErhz_bed9chVmPNKmL-TpQECZ6vPQGig-F_2pgL-4BCOJpcrQ&_nc_ohc=ndP0_R2UN3gQ7kNvwHknSNQ&_nc_oc=AdnYYy8CyRIWGthbVy8PyM0fDcC_7TXclbYpbBDuMIj_OoVn7a6_GAcmsw_qejhGoIo&_nc_zt=23&_nc_ht=scontent.fdac182-1.fna&_nc_gid=9U6fwaiqU3j2D6aoHbUR0Q&_nc_ss=8&oh=00_AfxGu4Lhysds0MDI-IgjZZIg6VTdllP_YW_0MqPdFu3Kcw&oe=69B4802A",
        type: 'upcoming'
    }
];

const PREVIOUS_CONVENORS = [
    {
        id: 1,
        name: "Rashidul Hasan Chowdhury",
        role: "Previous Convenor",
        description: "A dedicated leader who significantly contributed to the forum's growth and academic excellence during their tenure.",
        image: "https://scontent.fdac182-1.fna.fbcdn.net/v/t39.30808-6/513787727_10214494425552316_4048326532893654541_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=53a332&_nc_eui2=AeEDasxUkjynQOaH0AccVYI12YvrhONG3yXZi-uE40bfJcC_q7gMAVNxzKsNTNK3Fq9bDbZK9sj9gRrMLaqt8EVJ&_nc_ohc=B2Ii_1K2J6UQ7kNvwHoX59J&_nc_oc=Adm1C6PGMJojColW-JVjR4ZdCyuhmroxNK5mznAMmxYg00OMbJGwpZsU1wbNqTnZb3M&_nc_zt=23&_nc_ht=scontent.fdac182-1.fna&_nc_gid=fA_ctAhDigYPx5DYFYgkTQ&_nc_ss=8&oh=00_AfzGtmm4trId8pgAb7X2TNTQqpvQPpcJrpwrZSZZ8FO48Q&oe=69B48840"
    }
];

const CURRENT_TEAM = [
    {
        id: 1,
        name: "Farjana Sultana",
        role: "Convenor",
        description: "Leading the forum with a vision for academic excellence and student empowerment. Oversees all strategic initiatives and external partnerships.",
        image: "https://scontent.fdac182-1.fna.fbcdn.net/v/t39.30808-6/641339928_1421072986382316_4481939572374327600_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFVHRxfF0Jn9idD9qZ-txFDHghn-mWn3_weCGf6Zaff_Oi3eLACfNzjb_qsXP6XQRp59f54CFpW8fTljN71ZpTU&_nc_ohc=RxAyvW6n_RAQ7kNvwGFI1yy&_nc_oc=AdlAWYlqOvAUKomAzniAYhgaFK2WkJawinrOgZtQjCcD19Ha-wVMYIhjh4jUf-AhukU&_nc_zt=23&_nc_ht=scontent.fdac182-1.fna&_nc_gid=a6Y1VVSAkpbeAXvXmX1Bkw&_nc_ss=8&oh=00_Afyo_VHTcncd8FnpJLWwjPz44P8e4Tgih-EW524BwuZSNA&oe=69B4688F"
    },
    {
        id: 2,
        name: "Nanjiba Jahan Mim",
        role: "Coordinator",
        description: "Ensuring seamless execution of forum events and internal operations. Bridges the gap between the executive committee and general members.",
        image: "https://scontent.fdac182-1.fna.fbcdn.net/v/t39.30808-6/503249605_2692640977793832_2043577126613855433_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=dd6889&_nc_eui2=AeEIAufXKWicMIcntIhdgi87R7hcEH8HdKxHuFwQfwd0rIrUi8nN-nV2Clncmd0pDkjVeRJkqCiv2gbrtODGk2QL&_nc_ohc=-9QOJgvpLhIQ7kNvwFAKUbq&_nc_oc=AdkyWJWTxdnyaYrTCgyjB0OPlIlhkcFgi9s_4Q0-Sv9emEtzPNoT_gQv9WVsnh6VJJM&_nc_zt=23&_nc_ht=scontent.fdac182-1.fna&_nc_gid=fd-g0EUpgD7WIuZZu2H50A&_nc_ss=8&oh=00_Afx3ABZ0j_djLoRTTrUcO6TBNz2YGoVpjz1W1zCdd1anTQ&oe=69B46FE7"
    },
    {
        id: 3,
        name: "Ayasa Akter Mim",
        role: "Treasurer",
        description: "Managing the forum's financial resources with transparency and precision. Responsible for budgeting and financial reporting for all major events.",
        image: "https://scontent.fdac182-1.fna.fbcdn.net/v/t39.30808-6/532218144_1280081890323063_662245214630615100_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeHx_q3vawGO_MRF4AYoDFhzq0lcHM1XYKqrSVwczVdgqsv9NF6FKiOMshiHuGXps8e8Y44gCRqRonN3tnZTkd_h&_nc_ohc=KQP6Oi-KhWcQ7kNvwEapGQR&_nc_oc=AdlO3oNtLZ0E_s3_0fIXlzfTBe_13ZHwS8qj1cXUjYlEZn3Karred1Ig95AUiABZWK0&_nc_zt=23&_nc_ht=scontent.fdac182-1.fna&_nc_gid=q18QBSvJPYjxqKFmJONkyA&_nc_ss=8&oh=00_AfyHjYmX7t1zWa38pGXxyTCj7Dg0qjQCFWyj9Cn2cqD81Q&oe=69B4656A"
    },
    {
        id: 4,
        name: "Ayon Abdullah",
        role: "Social Media Secretary",
        description: "Driving the forum's digital presence and engagement. Crafts compelling narratives to showcase SUEF's impact to the wider community.",
        image: "https://scontent.fdac182-1.fna.fbcdn.net/v/t39.30808-6/478458551_1333509431165013_8210613718496881641_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHVlRMqXUHPdypxnMzteATRpyLvg4Vj-B2nIu-DhWP4HdhIkZFGGK8aHcGVTS7Gx0pa5VoyXV79n_LEav5h58oK&_nc_ohc=VAc3-FiGHsMQ7kNvwG8fU4R&_nc_oc=AdlPTGFeXkqx5HcD69MX10jLw4dz9957EljoMBc9O_aWQpg-twcaAqbibSVjDizhtHk&_nc_zt=23&_nc_ht=scontent.fdac182-1.fna&_nc_gid=BxO51FIgLLtNSrRE94-r6w&_nc_ss=8&oh=00_AfzjKLAtj6ySjlq1496jwmYjy1CrQC7zouG50t4A1KTYEg&oe=69B45A28"
    }
];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();
    
    // Set Current Year
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Render Components
    renderEvents();
    renderTeam();
    renderBlog();
    
    // Setup Navigation
    setupNavigation();
    
    // Setup Reveal on Scroll
    setupRevealOnScroll();
    
    // Setup Modals
    setupModals();
    
    // Setup Image Gallery Modal
    setupImageGalleryModal();
    
    // Setup Forms
    setupForms();
});

// --- Navigation ---
function setupNavigation() {
    const navbar = document.getElementById('navbar');
    const logoText = document.getElementById('nav-logo-text');
    const mobileMenuBtn = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('bg-white', 'shadow-md', 'py-2', 'scrolled');
            navbar.classList.remove('bg-transparent', 'py-4');
            logoText.classList.add('text-blue-900');
            logoText.classList.remove('text-white');
            mobileMenuBtn.classList.add('text-gray-700');
            mobileMenuBtn.classList.remove('text-white');
            navLinks.forEach(link => {
                link.classList.add('text-gray-700', 'hover:text-blue-900');
                link.classList.remove('text-white/90', 'hover:text-white');
            });
        } else {
            navbar.classList.remove('bg-white', 'shadow-md', 'py-2', 'scrolled');
            navbar.classList.add('bg-transparent', 'py-4');
            logoText.classList.remove('text-blue-900');
            logoText.classList.add('text-white');
            mobileMenuBtn.classList.remove('text-gray-700');
            mobileMenuBtn.classList.add('text-white');
            navLinks.forEach(link => {
                link.classList.remove('text-gray-700', 'hover:text-blue-900');
                link.classList.add('text-white/90', 'hover:text-white');
            });
        }
    });

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        });
    });
}

// --- Reveal on Scroll ---
function setupRevealOnScroll() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-left, .reveal-right').forEach(el => {
        observer.observe(el);
    });
}

// --- Rendering ---
function renderEvents() {
    const upcomingGrid = document.getElementById('upcoming-events-grid');
    const pastGrid = document.getElementById('past-events-grid');
    
    const upcoming = EVENTS.filter(e => e.type === 'upcoming');
    const past = EVENTS.filter(e => e.type === 'past');

    upcomingGrid.innerHTML = upcoming.map(event => createEventCard(event)).join('');
    pastGrid.innerHTML = past.map(event => createEventCard(event)).join('');
}

function createEventCard(event) {
    return `
        <div class="event-card bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 transition-all">
            <div class="relative h-48 overflow-hidden">
                <img src="${event.image}" alt="${event.title}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-110">
                <div class="absolute top-4 right-4 bg-blue-900 text-white text-xs font-bold px-3 py-1 rounded-full">
                    ${event.type === 'upcoming' ? 'Upcoming' : 'Past Event'}
                </div>
            </div>
            <div class="p-6">
                <div class="flex items-center gap-2 text-blue-600 text-sm font-medium mb-3">
                    <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
                    <span>${event.date}</span>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">${event.title}</h3>
                <div class="flex items-start gap-2 text-gray-500 text-sm mb-4">
                    <i data-lucide="map-pin" class="w-3.5 h-3.5 mt-1 flex-shrink-0"></i>
                    <span>${event.location}</span>
                </div>
                <p class="text-gray-600 text-sm mb-6 line-clamp-2">${event.description}</p>
                ${event.type === 'upcoming' 
                    ? `<button class="w-full py-2 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors">Learn More</button>`
                    : (event.fbLink 
                        ? `<a href="${event.fbLink}" target="_blank" rel="noopener noreferrer" class="w-full py-2 border border-blue-900 text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-center block">See Facebook Post</a>`
                        : `<button onclick="openGallery(${event.id})" class="w-full py-2 border border-blue-900 text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-colors">View Gallery</button>`
                      )
                }
            </div>
        </div>
    `;
}

function renderTeam() {
    const currentGrid = document.getElementById('current-team-grid');
    const previousGrid = document.getElementById('previous-convenors-grid');

    currentGrid.innerHTML = CURRENT_TEAM.map(member => createTeamCard(member, member.role === 'Convenor')).join('');
    previousGrid.innerHTML = PREVIOUS_CONVENORS.map(member => createTeamCard(member)).join('');
}

function createTeamCard(member, isConvenor = false) {
    return `
        <div class="team-card bg-white p-8 rounded-3xl shadow-xl border border-gray-100 text-center flex flex-col items-center">
            <div class="relative w-48 h-48 mb-8 group">
                <div class="absolute inset-0 bg-blue-900/10 rounded-full scale-110 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <img src="${member.image}" alt="${member.name}" class="w-full h-full object-cover rounded-full border-8 border-white shadow-2xl relative z-10">
                ${isConvenor ? `
                    <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-blue-900 text-white text-xs uppercase tracking-widest px-4 py-1.5 rounded-full font-bold shadow-lg z-20">
                        Convenor
                    </div>
                ` : ''}
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">${member.name}</h3>
            <p class="text-blue-600 font-semibold mb-3">${member.role}</p>
            ${member.description ? `<p class="text-gray-600 text-base italic leading-relaxed max-w-xs">${member.description}</p>` : ''}
        </div>
    `;
}

function renderBlog(filter = 'All') {
    const grid = document.getElementById('blog-posts-grid');
    const filtered = filter === 'All' ? BLOG_POSTS : BLOG_POSTS.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(post => `
        <div class="blog-card bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 flex flex-col">
            ${post.image ? `
                <div class="h-48 overflow-hidden">
                    <img src="${post.image}" alt="${post.title}" class="w-full h-full object-cover">
                </div>
            ` : ''}
            <div class="p-6 flex-grow">
                <div class="flex items-center justify-between mb-4">
                    <span class="text-[10px] uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        ${post.category}
                    </span>
                    <span class="text-xs text-gray-400">${post.date}</span>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-3 leading-tight">${post.title}</h3>
                <p class="text-gray-600 text-sm mb-6 line-clamp-3">${post.content}</p>
            </div>
            <div class="p-6 pt-0 border-t border-gray-50 mt-auto">
                <div class="flex flex-col gap-4">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-medium text-gray-500">By ${post.author}</span>
                    </div>
                    <button onclick="openAbstract(${post.id})" class="w-full py-3 bg-blue-900 text-white rounded-xl font-bold hover:bg-blue-800 transition-all text-center flex items-center justify-center gap-2">
                        View Abstract <i data-lucide="chevron-right" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Re-initialize icons for newly added elements
    lucide.createIcons();
}

// --- Modals ---
function setupModals() {
    // Gallery Modal
    document.getElementById('close-gallery').addEventListener('click', () => {
        document.getElementById('gallery-modal').classList.add('hidden');
    });

    // Abstract Modal
    document.getElementById('close-abstract').addEventListener('click', () => {
        document.getElementById('abstract-modal').classList.add('hidden');
    });
    document.getElementById('abstract-overlay').addEventListener('click', () => {
        document.getElementById('abstract-modal').classList.add('hidden');
    });

    // Research Modal
    document.getElementById('open-research-modal').addEventListener('click', () => {
        document.getElementById('research-modal').classList.remove('hidden');
    });
    document.getElementById('close-research').addEventListener('click', () => {
        document.getElementById('research-modal').classList.add('hidden');
    });
    document.getElementById('research-overlay').addEventListener('click', () => {
        document.getElementById('research-modal').classList.add('hidden');
    });

    // Blog Filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('bg-blue-900', 'text-white', 'shadow-lg');
                b.classList.add('bg-gray-100', 'text-gray-600');
            });
            btn.classList.add('bg-blue-900', 'text-white', 'shadow-lg');
            btn.classList.remove('bg-gray-100', 'text-gray-600');
            renderBlog(btn.dataset.filter);
        });
    });
}

function openGallery(eventId) {
    const event = EVENTS.find(e => e.id === eventId);
    if (!event) return;

    document.getElementById('gallery-title').textContent = event.title;
    const imagesContainer = document.getElementById('gallery-images');
    
    // Create placeholder gallery images
    let imagesHtml = '';
    for (let i = 1; i <= 6; i++) {
        imagesHtml += `
            <div class="aspect-video bg-gray-100 rounded-xl overflow-hidden relative group">
                <img src="https://picsum.photos/seed/${event.id}-${i}/800/600" alt="Gallery ${i}" class="gallery-img w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500">
                <div class="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span class="text-white text-xs font-bold uppercase tracking-widest">Photo ${i}</span>
                </div>
            </div>
        `;
    }
    imagesContainer.innerHTML = imagesHtml;
    document.getElementById('gallery-modal').classList.remove('hidden');
}

function openAbstract(postId) {
    const post = BLOG_POSTS.find(p => p.id === postId);
    if (!post) return;

    document.getElementById('abstract-category').textContent = post.category;
    document.getElementById('abstract-title').textContent = post.title;
    document.getElementById('abstract-meta').textContent = `By ${post.author} • ${post.date}`;
    document.getElementById('abstract-content').textContent = post.content;
    
    const linkContainer = document.getElementById('abstract-link-container');
    const link = document.getElementById('abstract-link');
    if (post.link) {
        link.href = post.link;
        linkContainer.classList.remove('hidden');
    } else {
        linkContainer.classList.add('hidden');
    }

    document.getElementById('abstract-modal').classList.remove('hidden');
    lucide.createIcons();
}

function setupImageGalleryModal() {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-image');
    const closeBtn = document.getElementById('close-image-modal');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const src = item.getAttribute('data-src');
            modalImg.src = src;
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    const closeModal = () => {
        modal.classList.add('hidden');
        modalImg.src = '';
        document.body.style.overflow = ''; // Restore scrolling
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// --- Forms ---
function setupForms() {
    // We are letting Netlify handle form submissions natively for the Research form.
    // No extra JavaScript is needed for the submission itself.
}
