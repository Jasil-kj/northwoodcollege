document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(10, 22, 40, 0.98)';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(10, 22, 40, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Mobile menu toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when a link is clicked
        const navAnchorTags = navLinks.querySelectorAll('a');
        navAnchorTags.forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            });
        });
    }

    // Dynamic content loading
    if (document.getElementById('faculty-grid')) fetchFaculty();
    if (document.getElementById('departments-grid')) fetchDepartments();
    if (document.getElementById('gallery-grid')) fetchGallery();
    if (document.getElementById('scholarships-grid')) fetchScholarships();

    // Contact Form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) setupFormSubmissions(contactForm);

    // Enroll Form handling
    const enrollForm = document.getElementById('enroll-form');
    if (enrollForm) setupFormSubmissions(enrollForm);

    // Countdown timer for enroll page
    const countdownEl = document.getElementById('countdown');
    if (countdownEl) startCountdown(countdownEl);
});

async function fetchFaculty() {
    const grid = document.getElementById('faculty-grid');
    grid.innerHTML = `
        <div class="faculty-card">
            <div class="faculty-img-wrapper">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&fit=crop" class="faculty-img" alt="Dr. Eleanor Vance">
            </div>
            <h3 class="faculty-name">Dr. Eleanor Vance</h3>
            <div class="faculty-title">Professor of AI</div>
            <p class="faculty-desc">A pioneer in machine learning research with over 15 years of experience, Dr. Vance leads our AI lab and has published 50+ papers in top-tier journals.</p>
        </div>
        <div class="faculty-card">
            <div class="faculty-img-wrapper">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&fit=crop" class="faculty-img" alt="Prof. Aris Thorne">
            </div>
            <h3 class="faculty-name">Prof. Aris Thorne</h3>
            <div class="faculty-title">Chair of Bioengineering</div>
            <p class="faculty-desc">An award-winning researcher in biomedical devices, Prof. Thorne bridges engineering and medicine to develop life-saving technologies for global health.</p>
        </div>
        <div class="faculty-card">
            <div class="faculty-img-wrapper">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&fit=crop" class="faculty-img" alt="Dr. Kenji Tanaka">
            </div>
            <h3 class="faculty-name">Dr. Kenji Tanaka</h3>
            <div class="faculty-title">Dean of Humanities</div>
            <p class="faculty-desc">With expertise in comparative literature and cultural studies, Dr. Tanaka fosters critical thinking and creative expression across all disciplines.</p>
        </div>
    `;
}

async function fetchDepartments() {
    const grid = document.getElementById('departments-grid');
    grid.className = "masonry-columns";
    grid.innerHTML = `
        <div class="masonry-col">
            <!-- Medical -->
            <div class="dept-dark-card">
                <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&fit=crop" class="dept-bg-img" alt="Medical">
                <div class="dept-icon-wrapper">⚕️</div>
                <h3>Medical &<br>Health Sciences</h3>
                <p>Advancing healthcare through rigorous research, clinical practice, and profound innovation.</p>
                <div style="display: flex; justify-content: center; margin-top: 0.5rem;">
                    <a href="/courses.html" class="btn btn-outline" style="padding: 0.6rem 1.5rem; letter-spacing: 1px;">LEARN MORE</a>
                </div>
            </div>
            <!-- Business -->
            <div class="dept-dark-card">
                <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&fit=crop" class="dept-bg-img" alt="Business">
                <div class="dept-icon-wrapper">📊</div>
                <h3>Business &<br>Management</h3>
                <p>Developing tomorrow's transformative leaders and entrepreneurs for global industries.</p>
                <div style="display: flex; justify-content: center; margin-top: 0.5rem;">
                    <a href="/courses.html" class="btn btn-outline" style="padding: 0.6rem 1.5rem; letter-spacing: 1px;">LEARN MORE</a>
                </div>
            </div>
        </div>
        <div class="masonry-col">
            <!-- Engineering -->
            <div class="dept-dark-card">
                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&fit=crop" class="dept-bg-img" alt="Engineering">
                <div class="dept-icon-wrapper">⚛️</div>
                <h3>Engineering &<br>Technology</h3>
                <p>Discovering boundaries with immense academic rigour and cutting-edge software frameworks.</p>
                <div style="display: flex; justify-content: center; margin-top: 0.5rem;">
                    <a href="/courses.html" class="btn btn-outline" style="padding: 0.6rem 1.5rem; letter-spacing: 1px;">LEARN MORE</a>
                </div>
            </div>
            <!-- Law -->
            <div class="dept-dark-card">
                <img src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&fit=crop" class="dept-bg-img" alt="Law">
                <div class="dept-icon-wrapper">⚖️</div>
                <h3>Law &<br>Public Policy</h3>
                <p>Equipping students to shape the future of justice, governance, and monumental public service.</p>
                <div style="display: flex; justify-content: center; margin-top: 0.5rem;">
                    <a href="/courses.html" class="btn btn-outline" style="padding: 0.6rem 1.5rem; letter-spacing: 1px;">LEARN MORE</a>
                </div>
            </div>
        </div>
        <div class="masonry-col">
            <!-- Arts -->
            <div class="dept-dark-card">
                <img src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&fit=crop" class="dept-bg-img" alt="Arts & Design">
                <div class="dept-icon-wrapper">🎨</div>
                <h3>Arts &<br>Design</h3>
                <p>Nurturing unique creativity, engaging visual storytelling, and rich cultural expression.</p>
                <div style="display: flex; justify-content: center; margin-top: 0.5rem;">
                    <a href="/courses.html" class="btn btn-outline" style="padding: 0.6rem 1.5rem; letter-spacing: 1px;">LEARN MORE</a>
                </div>
            </div>
            <!-- Science -->
            <div class="dept-dark-card">
                <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&fit=crop" class="dept-bg-img" alt="Science Labs">
                <div class="dept-icon-wrapper">🏛️</div>
                <h3>Science &<br>Humanities</h3>
                <p>Grounding perspective deeply with tradition, abstract thinking and empirical programs.</p>
                <div style="display: flex; justify-content: center; margin-top: 0.5rem;">
                    <a href="/courses.html" class="btn btn-outline" style="padding: 0.6rem 1.5rem; letter-spacing: 1px;">LEARN MORE</a>
                </div>
            </div>
        </div>
    `;
}

async function fetchGallery() {
    const grid = document.getElementById('gallery-grid');
    grid.className = "masonry-columns";
    grid.innerHTML = `
        <div class="masonry-col">
            <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=600&fit=crop" style="height: 350px;" alt="Modern Building">
            <div class="gallery-title-label">MODERN CAMPUS</div>
            <img src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&fit=crop" style="height: 250px;" alt="Soccer">
            <div class="gallery-title-label">SOCCER</div>
        </div>
        <div class="masonry-col">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&fit=crop" style="height: 400px;" alt="Girl Studying">
            <div class="gallery-title-label">STUDENT LIFE</div>
            <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&fit=crop" style="height: 200px;" alt="Doctors Studying">
        </div>
        <div class="masonry-col">
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&fit=crop" style="height: 250px;" alt="Meeting">
            <div class="gallery-title-label">MEETING</div>
            <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&fit=crop" style="height: 220px;" alt="Lab">
            <div class="gallery-title-label">RESEARCH LABS</div>
            <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&fit=crop" style="height: 200px;" alt="Books">
        </div>
    `;
}

async function fetchScholarships() {
    const grid = document.getElementById('scholarships-grid');
    grid.innerHTML = `
        <div class="scholarship-card">
            <div class="scholarship-icon-circle">🎖️</div>
            <h3 class="scholarship-title">Presidential Scholarship</h3>
            <p style="color: #666; margin-bottom: 2rem; font-size: 0.95rem;">Full tuition coverage for exceptionally gifted students demonstrating leadership.</p>
            <a href="/enroll.html" class="btn" style="width: 100%;">APPLY FOR AID</a>
        </div>
        <div class="scholarship-card">
            <div class="scholarship-icon-circle">💡</div>
            <h3 class="scholarship-title">Innovation Fund</h3>
            <p style="color: #666; margin-bottom: 2rem; font-size: 0.95rem;">Grants for students embarking on groundbreaking research and startups.</p>
            <a href="/enroll.html" class="btn" style="width: 100%;">APPLY FOR AID</a>
        </div>
        <div class="scholarship-card">
            <div class="scholarship-icon-circle">🌐</div>
            <h3 class="scholarship-title">Global Leaders Grant</h3>
            <p style="color: #666; margin-bottom: 2rem; font-size: 0.95rem;">Financial aid for international students showcasing extraordinary potential.</p>
            <a href="/enroll.html" class="btn" style="width: 100%;">APPLY FOR AID</a>
        </div>
    `;
}

function setupFormSubmissions(formEl) {
    formEl.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn = formEl.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'SUBMITTING...';
        btn.disabled = true;

        const alertEl = formEl.querySelector('.alert');
        if (alertEl) alertEl.style.display = 'none';

        const formData = new FormData(formEl);
        const data = Object.fromEntries(formData.entries());

        try {
            const res = await fetch('/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                if (alertEl) {
                    alertEl.className = 'alert success';
                    alertEl.innerHTML = 'Thank you! Your inquiry has been submitted successfully.';
                    alertEl.style.display = 'block';
                }
                formEl.reset();
            } else {
                throw new Error('Server returned an error.');
            }
        } catch (err) {
            console.error(err);
            if (alertEl) {
                alertEl.className = 'alert error';
                alertEl.innerHTML = 'Something went wrong. Please try again.';
                alertEl.style.display = 'block';
            }
        } finally {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    });
}

function startCountdown(el) {
    // Arbitrary target date for demo (14 days from now)
    const targetDate = new Date().getTime() + (14 * 24 * 60 * 60 * 1000);

    const updateTimer = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        el.innerHTML = `
            <div style="display: flex; gap: 1rem; justify-content: center; font-size: 2rem; font-weight: bold; color: var(--gold);">
                <div style="background: var(--navy); padding: 1rem; border-radius: 8px;">${days}d</div>
                <div style="background: var(--navy); padding: 1rem; border-radius: 8px;">${hours}h</div>
                <div style="background: var(--navy); padding: 1rem; border-radius: 8px;">${minutes}m</div>
                <div style="background: var(--navy); padding: 1rem; border-radius: 8px;">${seconds}s</div>
            </div>
        `;
    };

    updateTimer();
    setInterval(updateTimer, 1000);
}
