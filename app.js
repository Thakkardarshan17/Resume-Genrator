// --- Default SVG Avatar placeholder ---
const DEFAULT_AVATAR = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2394a3b8'><rect width='100%25' height='100%25' fill='%23f1f5f9'/><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>";

// --- Helper: Parse Phone Number with Country Code ---
function parsePhoneNumber(fullPhone) {
    if (!fullPhone) return { code: "+91", local: "" };
    const cleanPhone = fullPhone.trim();
    if (cleanPhone.startsWith("+")) {
        const sortedCodes = ["+91"];
        
        for (const code of sortedCodes) {
            if (cleanPhone.startsWith(code)) {
                let local = cleanPhone.substring(code.length).trim();
                return { code, local };
            }
        }
    }
    return { code: "+91", local: cleanPhone };
}

// --- Captcha Generator & Drawer ---
const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
let currentCaptchaCode = "";

function generateCaptchaCode() {
    let code = "";
    for (let i = 0; i < 6; i++) {
        code += CAPTCHA_CHARS.charAt(Math.floor(Math.random() * CAPTCHA_CHARS.length));
    }
    return code;
}

function drawCaptcha() {
    const canvas = document.getElementById("captcha-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    
    currentCaptchaCode = generateCaptchaCode();
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Background style check (defaults to light gray for login card)
    const isDark = document.body.classList.contains("dark-theme") || document.body.classList.contains("bg-dark");
    ctx.fillStyle = isDark ? "#1e293b" : "#f1f5f9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Background noise lines
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = isDark ? `rgba(255,255,255,${0.1 + Math.random() * 0.15})` : `rgba(0,0,0,${0.1 + Math.random() * 0.15})`;
        ctx.beginPath();
        ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.stroke();
    }
    
    // Background noise dots
    for (let i = 0; i < 35; i++) {
        ctx.fillStyle = isDark ? `rgba(255,255,255,${Math.random() * 0.3})` : `rgba(0,0,0,${Math.random() * 0.3})`;
        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 1 + Math.random() * 1.5, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Text drawing
    ctx.textBaseline = "middle";
    const charWidth = (canvas.width - 20) / 6;
    
    for (let i = 0; i < currentCaptchaCode.length; i++) {
        const char = currentCaptchaCode.charAt(i);
        const fontSize = 16 + Math.random() * 5;
        const angle = (-15 + Math.random() * 30) * Math.PI / 180;
        
        ctx.save();
        const x = 10 + i * charWidth + charWidth / 2;
        const y = canvas.height / 2;
        ctx.translate(x, y);
        ctx.rotate(angle);
        
        ctx.font = `bold ${fontSize}px "Outfit", "Inter", sans-serif`;
        ctx.fillStyle = isDark 
            ? `hsl(${180 + Math.random() * 180}, 75%, 70%)` 
            : `hsl(${Math.random() * 360}, 65%, 45%)`;
        
        ctx.fillText(char, -charWidth / 4, 0);
        ctx.restore();
    }
}

// --- Default Mock Candidate Data (Follows strict resume guidelines) ---
const DEMO_RESUME = {
    personal: {
        fullName: "Alex Mercer",
        jobTitle: "Senior Cloud Solutions Architect",
        email: "alex.mercer@cloudtech.io",
        phone: "+91 9876543210",
        location: "Seattle, WA",
        linkedin: "linkedin.com/in/alexmercer-cloud",
        website: "alexmercer.dev"
    },
    summary: "Senior Solutions Architect with 8+ years of experience specializing in high-throughput cloud infrastructure and containerized microservices. Driven to optimize reliability and cost efficiency, having reduced AWS expenditure by $1.2M annually while maintaining 99.99% uptime. Proven leader of cross-functional engineering teams, deploying enterprise-grade architectures using Terraform, Kubernetes, and Go.",
    experience: [
        {
            company: "Apex Enterprise Systems",
            role: "Lead Cloud Solutions Architect",
            location: "Seattle, WA",
            dates: "Oct 2022 - Present",
            bullets: "Spearheaded migration of legacy monolithic payment infrastructure to AWS microservices, improving transaction latency by 42%.\nOrchestrated multi-region Kubernetes deployments handling 50M+ daily API requests with zero downtime.\nAutomated Infrastructure as Code (IaC) pipelines via Terraform, reducing environment provisioning cycles from 14 days to 18 minutes.\nDirected a cross-functional team of 12 cloud engineers, establishing SLA metrics and standardizing Agile sprint methodologies."
        },
        {
            company: "Nova Scale Networks",
            role: "Senior Cloud Engineer",
            location: "San Francisco, CA",
            dates: "Jun 2019 - Sep 2022",
            bullets: "Designed and implemented auto-scaling API gateway that decreased server response time by 150ms under peak load.\nFormulated telemetry dashboards using Prometheus and Grafana, lowering Mean Time to Resolution (MTTR) by 65%.\nNegotiated enterprise hosting tiers, trimming monthly operational expenses by 22% ($100K+/month) without sacrificing throughput."
        }
    ],
    education: [
        {
            school: "University of Washington",
            degree: "M.S. in Computer Science",
            location: "Seattle, WA",
            dates: "Sep 2017 - June 2019"
        },
        {
            school: "Oregon State University",
            degree: "B.S. in Computer Science & Engineering",
            location: "Corvallis, OR",
            dates: "Sep 2013 - June 2017"
        }
    ],
    skills: {
        tech: "Go, Python, Java, SQL, Terraform, Kubernetes, Docker, AWS (EC2, EKS, RDS, S3), Google Cloud Platform, Kafka, Prometheus",
        tools: "Git, Jenkins, GitLab CI/CD, JIRA, Linux, Datadog, Grafana, HashiCorp Vault",
        soft: "System Architecture, Cross-functional Leadership, Agile Scrum, Cloud FinOps, Microservices, CI/CD Pipelines"
    },
    projects: [
        {
            title: "Automated Cost-Optimizer (Open Source)",
            role: "Creator & Lead Contributor",
            tech: "Go, Kubernetes API, Prometheus",
            bullets: "Developed a custom Kubernetes controller that monitors node utilization and downsizes idle pods, reducing compute cost by up to 35%.\nAttracted 1,200+ GitHub stars and integrated contributions from 18 developers worldwide."
        },
        {
            title: "Global CDN Edge Router",
            role: "Principal Developer",
            tech: "Rust, WebAssembly, Cloudflare Workers",
            bullets: "Engineered ultra-low latency routing middleware resolving global assets under 12ms.\nImplemented distributed rate-limiting to mitigate DDoS attempts, safeguarding 4 critical web portals."
        }
    ],
    certifications: [
        { name: "AWS Certified Solutions Architect – Professional", issuer: "Amazon Web Services", date: "2024" },
        { name: "Certified Kubernetes Administrator (CKA)", issuer: "The Linux Foundation", date: "2023" }
    ],
    awards: [
        { title: "Apex Engineering Excellence Award", issuer: "Apex Enterprise Systems", date: "2024" },
        { title: "Dean's Excellence Fellowship", issuer: "University of Washington", date: "2018" }
    ],
    volunteer: [
        { role: "Technical Volunteer Mentor", org: "Code.org Seattle Chapter", dates: "2021 - Present", desc: "Taught fundamental Python and web development principles to classes of 25+ underrepresented high school students." }
    ],
    languages: [
        { language: "English", proficiency: "Native" },
        { language: "Spanish", proficiency: "Conversational" }
    ],
    publications: [
        { title: "Optimizing High-Throughput Kubernetes Clusters for Financial Transactions", publisher: "Tech Architecture Journal", date: "Nov 2023", desc: "Published peer-reviewed paper detailing performance optimizations on container networks." }
    ]
};

// --- Empty State Template ---
const EMPTY_RESUME = {
    personal: { fullName: "", jobTitle: "", email: "", phone: "", location: "", linkedin: "", website: "" },
    summary: "",
    experience: [],
    education: [],
    skills: { tech: "", tools: "", soft: "" },
    projects: [],
    certifications: [],
    awards: [],
    volunteer: [],
    languages: [],
    publications: []
};

// --- App State ---
let registeredUsers = JSON.parse(localStorage.getItem("antigravity_registered_users")) || [];
let currentUser = JSON.parse(localStorage.getItem("antigravity_current_user")) || null;
let resumeData = JSON.parse(JSON.stringify(EMPTY_RESUME));
let userProfile = {};
let currentZoom = 100;

function getUserKey(suffix) {
    if (currentUser) {
        return `antigravity_${currentUser.email}_${suffix}`;
    } else {
        return `antigravity_guest_${suffix}`;
    }
}

// Ensure demo user is registered by default
if (!registeredUsers.some(u => u.email === "alex.mercer@cloudtech.io")) {
    registeredUsers.push({
        name: "Alex Mercer",
        email: "alex.mercer@cloudtech.io",
        password: "password123"
    });
    localStorage.setItem("antigravity_registered_users", JSON.stringify(registeredUsers));
}

// --- Splash Screen Controller ---
function initSplashScreen() {
    const splash = document.getElementById("splash-screen");
    if (splash) {
        setTimeout(() => {
            splash.classList.add("fade-out");
            setTimeout(() => {
                splash.remove();
            }, 500); // Match CSS transition duration
        }, 2200); // Match loader bar duration + buffer
    }
}

// --- Initialize App ---
document.addEventListener("DOMContentLoaded", () => {
    initSplashScreen();
    setupAccordion();
    setupDynamicLists();
    setupEventListeners();
    setupAuthGateway();
    initializeCustomDropdowns();
    setupMobileNav();
    
    // Check if user is logged in
    if (currentUser) {
        initWorkspace();
    } else {
        // Show auth overlay
        document.getElementById("auth-overlay").classList.remove("hidden");
    }
});

function initWorkspace() {
    // 1. Hide auth overlay
    document.getElementById("auth-overlay").classList.add("hidden");
    
    // 2. Load user profile and resume data
    const defaultProfile = {
        firstName: currentUser.isGuest ? "Guest" : (currentUser.name ? currentUser.name.split(" ")[0] : "Alex"),
        lastName: currentUser.isGuest ? "User" : (currentUser.name ? currentUser.name.split(" ").slice(1).join(" ") : "Mercer"),
        email: currentUser.email,
        jobTitle: currentUser.email === "alex.mercer@cloudtech.io" ? "Senior Cloud Solutions Architect" : "",
        avatarUrl: currentUser.email === "alex.mercer@cloudtech.io" ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&fit=crop&q=80" : "",
        includePhoto: true,
        photoSize: 80
    };
    userProfile = JSON.parse(localStorage.getItem(getUserKey("user_profile"))) || defaultProfile;
    
    const defaultResume = currentUser.email === "alex.mercer@cloudtech.io" ? { ...DEMO_RESUME } : JSON.parse(JSON.stringify(EMPTY_RESUME));
    resumeData = JSON.parse(localStorage.getItem(getUserKey("resume_data"))) || defaultResume;
    
    // 3. Setup user dashboard UI
    setupUserDashboard();
    setupSidebarAvatarEditor();
    
    // 4. Load resume data into inputs and render
    loadStateIntoInputs();
    updateCoachDashboard();
    updateWorkspaceBackground();
    updateResumeAppearance();
    
    // 5. Initialize Feedback Chat Assistant
    initializeChatAssistant();
}

function showAuthAlert(alertId, message) {
    const alertEl = document.getElementById(alertId);
    alertEl.textContent = message;
    alertEl.style.display = "block";
}

function setupAuthGateway() {
    const tabSignin = document.getElementById("tab-btn-signin");
    const tabSignup = document.getElementById("tab-btn-signup");
    const formSignin = document.getElementById("form-signin");
    const formSignup = document.getElementById("form-signup");
    
    // Tab switching
    tabSignin.addEventListener("click", () => {
        tabSignin.classList.add("active");
        tabSignup.classList.remove("active");
        formSignin.classList.add("active");
        formSignup.classList.remove("active");
        document.getElementById("signin-alert").style.display = "none";
        document.getElementById("signup-alert").style.display = "none";
        drawCaptcha(); // Refresh CAPTCHA code on tab switch
    });
    
    tabSignup.addEventListener("click", () => {
        tabSignup.classList.add("active");
        tabSignin.classList.remove("active");
        formSignup.classList.add("active");
        formSignin.classList.remove("active");
        document.getElementById("signin-alert").style.display = "none";
        document.getElementById("signup-alert").style.display = "none";
    });
    
    // Forgot Password Trigger
    document.getElementById("btn-forgot-password").addEventListener("click", () => {
        const email = prompt("Enter your email address to recover your password:");
        if (email === null) return; // Cancelled
        
        const cleanEmail = email.trim().toLowerCase();
        if (!cleanEmail) {
            alert("Please enter a valid email address.");
            return;
        }
        
        const user = registeredUsers.find(u => u.email === cleanEmail);
        if (user) {
            alert(`Demo Mode Recovery:\n\nThe registered password for ${user.email} is:\n"${user.password}"`);
        } else {
            alert("This email address is not registered in the system.");
        }
    });
    
    // Password visibility toggle
    document.querySelectorAll(".btn-toggle-password").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-target");
            const input = document.getElementById(targetId);
            if (input.type === "password") {
                input.type = "text";
                btn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;
            } else {
                input.type = "password";
                btn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
            }
        });
    });
    
    // Sign In Submit
    formSignin.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // CAPTCHA Validation
        const captchaInput = document.getElementById("signin-captcha").value.trim().toUpperCase();
        if (captchaInput !== currentCaptchaCode) {
            showAuthAlert("signin-alert", "Security check failed. Please enter the correct code.");
            drawCaptcha();
            document.getElementById("signin-captcha").value = "";
            return;
        }

        const email = document.getElementById("signin-email").value.trim().toLowerCase();
        const password = document.getElementById("signin-password").value;
        
        const user = registeredUsers.find(u => u.email === email);
        if (!user || user.password !== password) {
            showAuthAlert("signin-alert", "Invalid email or password.");
            drawCaptcha(); // Refresh on failure
            document.getElementById("signin-captcha").value = "";
            return;
        }
        
        // Save or clear credentials based on Remember me checkbox
        const rememberCheckbox = document.getElementById("signin-remember");
        if (rememberCheckbox && rememberCheckbox.checked) {
            localStorage.setItem("antigravity_remembered_email", email);
            localStorage.setItem("antigravity_remembered_password", password);
        } else {
            localStorage.removeItem("antigravity_remembered_email");
            localStorage.removeItem("antigravity_remembered_password");
        }
        
        currentUser = { name: user.name, email: user.email };
        localStorage.setItem("antigravity_current_user", JSON.stringify(currentUser));
        initWorkspace();
    });
    
    // Sign Up Submit
    formSignup.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("signup-name").value.trim();
        const email = document.getElementById("signup-email").value.trim().toLowerCase();
        const password = document.getElementById("signup-password").value;
        
        const emailExists = registeredUsers.some(u => u.email === email);
        if (emailExists) {
            showAuthAlert("signup-alert", "This email address is already registered.");
            return;
        }
        
        if (password.length < 8) {
            showAuthAlert("signup-alert", "Password must be at least 8 characters.");
            return;
        }
        
        // Register user
        const newUser = { name, email, password };
        registeredUsers.push(newUser);
        localStorage.setItem("antigravity_registered_users", JSON.stringify(registeredUsers));
        
        // Automatically save credentials on sign up
        localStorage.setItem("antigravity_remembered_email", email);
        localStorage.setItem("antigravity_remembered_password", password);
        
        currentUser = { name, email };
        localStorage.setItem("antigravity_current_user", JSON.stringify(currentUser));
        initWorkspace();
    });
    
    // Refresh CAPTCHA
    const btnRefresh = document.getElementById("btn-refresh-captcha");
    if (btnRefresh) {
        btnRefresh.addEventListener("click", () => {
            drawCaptcha();
        });
    }
    
    // Initial CAPTCHA Draw
    drawCaptcha();
    
    // Pre-populate remembered credentials if available
    const rememberedEmail = localStorage.getItem("antigravity_remembered_email");
    const rememberedPassword = localStorage.getItem("antigravity_remembered_password");
    if (rememberedEmail && rememberedPassword) {
        const emailInput = document.getElementById("signin-email");
        const passwordInput = document.getElementById("signin-password");
        const rememberCheckbox = document.getElementById("signin-remember");
        
        if (emailInput) emailInput.value = rememberedEmail;
        if (passwordInput) passwordInput.value = rememberedPassword;
        if (rememberCheckbox) rememberCheckbox.checked = true;
    }
}

function setupMobileNav() {
    const btnEdit = document.getElementById("btn-mobile-edit");
    const btnPreview = document.getElementById("btn-mobile-preview");
    const workspace = document.querySelector(".app-workspace");
    
    if (!btnEdit || !btnPreview || !workspace) return;
    
    btnEdit.addEventListener("click", () => {
        btnEdit.classList.add("active");
        btnPreview.classList.remove("active");
        workspace.classList.remove("mobile-view-preview");
        if (typeof adjustMobilePreviewScale === "function") {
            adjustMobilePreviewScale();
        }
    });
    
    btnPreview.addEventListener("click", () => {
        btnPreview.classList.add("active");
        btnEdit.classList.remove("active");
        workspace.classList.add("mobile-view-preview");
        
        // Force preview rendering when user switches to preview step
        if (typeof renderPreview === "function") {
            renderPreview();
        }
        
        // Schedule scaling after the reflow is complete to ensure correct dimensions
        requestAnimationFrame(() => {
            setTimeout(() => {
                if (typeof adjustMobilePreviewScale === "function") {
                    adjustMobilePreviewScale();
                }
            }, 30);
        });
    });

    // Listen to resize events to scale preview sheet dynamically
    window.addEventListener("resize", () => {
        if (typeof adjustMobilePreviewScale === "function") {
            adjustMobilePreviewScale();
        }
    });
    
    // Add ResizeObserver to watch for content changes that affect resume height
    const sheet = document.getElementById("resume-sheet");
    if (sheet && window.ResizeObserver) {
        const resizeObserver = new ResizeObserver(() => {
            if (typeof updatePagePagination === "function") {
                updatePagePagination();
            }
            if (typeof adjustMobilePreviewScale === "function" && document.querySelector(".app-workspace").classList.contains("mobile-view-preview")) {
                adjustMobilePreviewScale();
            }
        });
        resizeObserver.observe(sheet);
    }
}

let lastScrollHeight = 0;
function updatePagePagination() {
    const sheet = document.getElementById("resume-sheet");
    const container = document.querySelector(".paper-container");
    if (!sheet) return;
    
    // Check if we are on mobile/tablet view (<= 1024px)
    const isMobile = window.innerWidth <= 1024;
    
    if (!isMobile) {
        // Clear pagination breaks and reset height for desktop PC view
        const existingBreaks = sheet.querySelectorAll(".html-page-break-divider, .html-page-break-label");
        existingBreaks.forEach(el => el.remove());
        sheet.style.height = "";
        lastScrollHeight = 0;
        return;
    }
    
    // Temporarily clear page height, transform, and parent container constraints to measure true unconstrained scroll height
    const currentHeightStyle = sheet.style.height;
    const currentTransform = sheet.style.transform;
    let currentContainerHeight = "";
    
    if (container) {
        currentContainerHeight = container.style.height;
        container.style.height = "auto";
        container.style.overflow = "visible";
    }
    
    sheet.style.height = "auto";
    sheet.style.transform = "none";
    
    const scrollHeight = sheet.scrollHeight;
    
    // Restore parent container height
    if (container) {
        container.style.height = currentContainerHeight;
        container.style.overflow = "";
    }
    
    // If scroll height hasn't changed, restore current styles/transform and return early
    if (scrollHeight === lastScrollHeight) {
        sheet.style.height = currentHeightStyle;
        sheet.style.transform = currentTransform;
        return;
    }
    lastScrollHeight = scrollHeight;
    
    // Clear any existing page breaks
    const existingBreaks = sheet.querySelectorAll(".html-page-break-divider, .html-page-break-label");
    existingBreaks.forEach(el => el.remove());
    
    const pageHeight = 1123; // Standard A4 page height in pixels at 794px width
    const pageCount = Math.ceil(scrollHeight / pageHeight);
    
    if (pageCount <= 1) {
        sheet.style.height = `${pageHeight}px`;
    } else {
        // Let height flow naturally to prevent blank space at the end of the last page
        sheet.style.height = "auto";
        sheet.style.position = "relative";
        
        for (let i = 1; i < pageCount; i++) {
            const topPos = i * pageHeight;
            
            // Draw a dashed visual line across the page split
            const divider = document.createElement("div");
            divider.className = "html-page-break-divider";
            divider.style.top = `${topPos}px`;
            
            // Draw a label displaying page separation
            const label = document.createElement("div");
            label.className = "html-page-break-label";
            label.style.top = `${topPos}px`;
            label.textContent = `PAGE ${i} | PAGE ${i + 1}`;
            
            sheet.appendChild(divider);
            sheet.appendChild(label);
        }
    }
    
    // Restore transform style
    sheet.style.transform = currentTransform;
}

function adjustMobilePreviewScale() {
    const workspace = document.querySelector(".app-workspace");
    const sheet = document.getElementById("resume-sheet");
    const container = document.querySelector(".paper-container");
    const workspaceRight = document.querySelector(".workspace-right");
    
    if (!sheet || !container) return;
    
    // Check if we are on mobile/tablet view (<= 1024px)
    const isMobile = window.innerWidth <= 1024;
    
    if (!isMobile || !workspace || !workspace.classList.contains("mobile-view-preview")) {
        // Reset styles for desktop
        sheet.style.transform = `scale(${currentZoom / 100})`;
        sheet.style.transformOrigin = "top center";
        sheet.style.margin = "";
        container.style.height = "";
        container.style.display = "";
        
        const zoomValueEl = document.getElementById("zoom-value");
        if (zoomValueEl) {
            zoomValueEl.textContent = `${currentZoom}%`;
        }
        return;
    }
    
    if (!workspaceRight) return;
    
    // Calculate available width
    const padding = 32; // 1rem left + 1rem right padding
    const availableWidth = workspaceRight.clientWidth - padding;
    if (availableWidth <= 0) return; // Safeguard if hidden or dimensions not ready
    
    // Temporarily clear transform to get exact unscaled dimensions (prevents WebKit scaled dimension bugs)
    const currentTransform = sheet.style.transform;
    sheet.style.transform = "none";
    
    const baseWidth = sheet.offsetWidth || 794; // Standard A4 width in pixels
    const baseHeight = sheet.offsetHeight || 1123;
    
    sheet.style.transform = currentTransform;
    
    let factor = availableWidth / baseWidth;
    if (factor > 1) factor = 1;
    
    // Switch container to block to prevent flexbox from incorrectly centering the unscaled layout box
    container.style.display = "block";
    
    // Apply transform scale
    sheet.style.transform = `scale(${factor})`;
    sheet.style.transformOrigin = "top left";
    
    // Center the visually scaled element manually using margin
    const leftOffset = Math.max(0, (availableWidth - (baseWidth * factor)) / 2);
    sheet.style.margin = `0 0 0 ${leftOffset}px`;
    
    // Set container height based on scaled A4 height, plus extra padding to prevent shadow/content cutoff
    container.style.height = `${(baseHeight * factor) + 48}px`;
    
    // Update zoom display
    const zoomValueEl = document.getElementById("zoom-value");
    if (zoomValueEl) {
        zoomValueEl.textContent = `${Math.round(factor * 100)}%`;
    }
}


// --- Accordion Logic ---
function setupAccordion() {
    const headers = document.querySelectorAll(".accordion-header");
    headers.forEach(header => {
        header.addEventListener("click", () => {
            const item = header.parentElement;
            const isActive = item.classList.contains("active");
            
            // Close other items
            document.querySelectorAll(".accordion-item").forEach(el => {
                el.classList.remove("active");
            });

            // Toggle current
            if (!isActive) {
                item.classList.add("active");
            }
        });
    });
}

// --- Zoom Controls ---
function updateZoom(amount) {
    currentZoom = Math.max(50, Math.min(150, currentZoom + amount));
    document.getElementById("zoom-value").textContent = `${currentZoom}%`;
    const sheet = document.getElementById("resume-sheet");
    sheet.style.transform = `scale(${currentZoom / 100})`;
}

// --- Setup Dynamic Item Lists UI Generators ---
function setupDynamicLists() {
    // Experience List Actions
    document.getElementById("btn-add-experience").addEventListener("click", () => addExperienceField());
    // Education List Actions
    document.getElementById("btn-add-education").addEventListener("click", () => addEducationField());
    // Projects List Actions
    document.getElementById("btn-add-project").addEventListener("click", () => addProjectField());
    // Certifications Actions
    document.getElementById("btn-add-certification").addEventListener("click", () => addCertificationField());
    // Awards Actions
    document.getElementById("btn-add-award").addEventListener("click", () => addAwardField());
    // Volunteer Actions
    document.getElementById("btn-add-volunteer").addEventListener("click", () => addVolunteerField());
    // Languages Actions
    document.getElementById("btn-add-language").addEventListener("click", () => addLanguageField());
    // Publications Actions
    document.getElementById("btn-add-publication").addEventListener("click", () => addPublicationField());
}

// --- Helper: Generate experience inputs ---
function addExperienceField(data = { company: "", role: "", location: "", dates: "", bullets: "" }) {
    const list = document.getElementById("experience-list");
    const id = "exp-" + Date.now() + Math.random().toString(36).substr(2, 5);
    
    const div = document.createElement("div");
    div.className = "dynamic-item";
    div.id = id;
    div.innerHTML = `
        <button class="btn-remove-item" onclick="removeDynamicItem('${id}', 'experience')">×</button>
        <div class="form-grid">
            <div>
                <label>Company</label>
                <input type="text" class="exp-company" placeholder="e.g. Google" value="${data.company}">
            </div>
            <div>
                <label>Job Title/Role</label>
                <input type="text" class="exp-role" placeholder="e.g. Systems Engineer" value="${data.role}">
            </div>
            <div>
                <label>Location</label>
                <input type="text" class="exp-location" placeholder="e.g. Mountain View, CA" value="${data.location}">
            </div>
            <div>
                <label>Date / Duration</label>
                <input type="text" class="exp-dates" placeholder="e.g. Jan 2020 - Present" value="${data.dates}">
            </div>
            <div class="field-full">
                <label>Responsibilities & Accomplishments (One bullet per line)</label>
                <textarea class="exp-bullets" rows="4" placeholder="Spearheaded migration to cloud, improving uptime to 99.9%.\nManaged $50K hardware deployment project ahead of schedule.">${data.bullets}</textarea>
                <div class="field-help">Write impact-focused points. Start each line with an active verb (e.g. engineered, decreased). Include a number or scale metric.</div>
            </div>
        </div>
    `;
    list.appendChild(div);
    attachInputListeners(div);
}

// --- Helper: Generate education inputs ---
function addEducationField(data = { school: "", degree: "", location: "", dates: "" }) {
    const list = document.getElementById("education-list");
    const id = "edu-" + Date.now() + Math.random().toString(36).substr(2, 5);
    
    const div = document.createElement("div");
    div.className = "dynamic-item";
    div.id = id;
    div.innerHTML = `
        <button class="btn-remove-item" onclick="removeDynamicItem('${id}', 'education')">×</button>
        <div class="form-grid">
            <div class="field-full">
                <label>Institution/School</label>
                <input type="text" class="edu-school" placeholder="e.g. Stanford University" value="${data.school}">
            </div>
            <div class="field-full">
                <label>Degree & Major</label>
                <input type="text" class="edu-degree" placeholder="e.g. B.S. in Computer Science" value="${data.degree}">
            </div>
            <div>
                <label>Location</label>
                <input type="text" class="edu-location" placeholder="e.g. Stanford, CA" value="${data.location}">
            </div>
            <div>
                <label>Date / Graduation Year</label>
                <input type="text" class="edu-dates" placeholder="e.g. Graduated Jun 2018" value="${data.dates}">
            </div>
        </div>
    `;
    list.appendChild(div);
    attachInputListeners(div);
}

// --- Helper: Generate project inputs ---
function addProjectField(data = { title: "", role: "", tech: "", bullets: "" }) {
    const list = document.getElementById("projects-list");
    const id = "proj-" + Date.now() + Math.random().toString(36).substr(2, 5);
    
    const div = document.createElement("div");
    div.className = "dynamic-item";
    div.id = id;
    div.innerHTML = `
        <button class="btn-remove-item" onclick="removeDynamicItem('${id}', 'projects')">×</button>
        <div class="form-grid">
            <div>
                <label>Project Title</label>
                <input type="text" class="proj-title" placeholder="e.g. Open-source Router" value="${data.title}">
            </div>
            <div>
                <label>Your Role</label>
                <input type="text" class="proj-role" placeholder="e.g. Lead Developer" value="${data.role}">
            </div>
            <div class="field-full">
                <label>Technologies Used</label>
                <input type="text" class="proj-tech" placeholder="e.g. Rust, Go, WebAssembly" value="${data.tech}">
            </div>
            <div class="field-full">
                <label>Project Description/Bullets (One bullet per line)</label>
                <textarea class="proj-bullets" rows="3" placeholder="Architected core routing system serving 10K requests/sec.\nReleased codebase under MIT license, attracting 200+ forks.">${data.bullets}</textarea>
            </div>
        </div>
    `;
    list.appendChild(div);
    attachInputListeners(div);
}

// --- Helper: Generate certification inputs ---
function addCertificationField(data = { name: "", issuer: "", date: "" }) {
    const list = document.getElementById("certifications-list");
    const id = "cert-" + Date.now() + Math.random().toString(36).substr(2, 5);
    
    const div = document.createElement("div");
    div.className = "dynamic-item";
    div.id = id;
    div.innerHTML = `
        <button class="btn-remove-item" onclick="removeDynamicItem('${id}', 'certifications')">×</button>
        <div class="form-grid">
            <div class="field-full">
                <label>Certification Name</label>
                <input type="text" class="cert-name" placeholder="e.g. AWS Solutions Architect" value="${data.name}">
            </div>
            <div>
                <label>Issuing Organization</label>
                <input type="text" class="cert-issuer" placeholder="e.g. Amazon Web Services" value="${data.issuer}">
            </div>
            <div>
                <label>Year Earned</label>
                <input type="text" class="cert-date" placeholder="e.g. 2024" value="${data.date}">
            </div>
        </div>
    `;
    list.appendChild(div);
    attachInputListeners(div);
}

// --- Helper: Generate award inputs ---
function addAwardField(data = { title: "", issuer: "", date: "" }) {
    const list = document.getElementById("awards-list");
    const id = "award-" + Date.now() + Math.random().toString(36).substr(2, 5);
    
    const div = document.createElement("div");
    div.className = "dynamic-item";
    div.id = id;
    div.innerHTML = `
        <button class="btn-remove-item" onclick="removeDynamicItem('${id}', 'awards')">×</button>
        <div class="form-grid">
            <div class="field-full">
                <label>Award Title</label>
                <input type="text" class="award-title" placeholder="e.g. Innovator of the Year" value="${data.title}">
            </div>
            <div>
                <label>Organization / Issuer</label>
                <input type="text" class="award-issuer" placeholder="e.g. Company Inc." value="${data.issuer}">
            </div>
            <div>
                <label>Year Awarded</label>
                <input type="text" class="award-date" placeholder="e.g. 2023" value="${data.date}">
            </div>
        </div>
    `;
    list.appendChild(div);
    attachInputListeners(div);
}

// --- Helper: Generate volunteer inputs ---
function addVolunteerField(data = { role: "", org: "", dates: "", desc: "" }) {
    const list = document.getElementById("volunteer-list");
    const id = "vol-" + Date.now() + Math.random().toString(36).substr(2, 5);
    
    const div = document.createElement("div");
    div.className = "dynamic-item";
    div.id = id;
    div.innerHTML = `
        <button class="btn-remove-item" onclick="removeDynamicItem('${id}', 'volunteer')">×</button>
        <div class="form-grid">
            <div>
                <label>Role</label>
                <input type="text" class="vol-role" placeholder="e.g. Volunteer Instructor" value="${data.role}">
            </div>
            <div>
                <label>Organization</label>
                <input type="text" class="vol-org" placeholder="e.g. Red Cross" value="${data.org}">
            </div>
            <div>
                <label>Dates</label>
                <input type="text" class="vol-dates" placeholder="e.g. 2021 - Present" value="${data.dates}">
            </div>
            <div class="field-full">
                <label>Description of Impact</label>
                <input type="text" class="vol-desc" placeholder="e.g. Tutored 20+ students weekly in introductory arithmetic." value="${data.desc}">
            </div>
        </div>
    `;
    list.appendChild(div);
    attachInputListeners(div);
}

// --- Helper: Generate language inputs ---
function addLanguageField(data = { language: "", proficiency: "" }) {
    const list = document.getElementById("languages-list");
    const id = "lang-" + Date.now() + Math.random().toString(36).substr(2, 5);
    
    const div = document.createElement("div");
    div.className = "dynamic-item";
    div.id = id;
    div.innerHTML = `
        <button class="btn-remove-item" onclick="removeDynamicItem('${id}', 'languages')">×</button>
        <div class="form-grid">
            <div>
                <label>Language</label>
                <input type="text" class="lang-name" placeholder="e.g. French" value="${data.language}">
            </div>
            <div>
                <label>Proficiency</label>
                <input type="text" class="lang-prof" placeholder="e.g. Native / Conversational / Fluent" value="${data.proficiency}">
            </div>
        </div>
    `;
    list.appendChild(div);
    attachInputListeners(div);
}

// --- Helper: Generate publication inputs ---
function addPublicationField(data = { title: "", publisher: "", date: "", desc: "" }) {
    const list = document.getElementById("publications-list");
    const id = "pub-" + Date.now() + Math.random().toString(36).substr(2, 5);
    
    const div = document.createElement("div");
    div.className = "dynamic-item";
    div.id = id;
    div.innerHTML = `
        <button class="btn-remove-item" onclick="removeDynamicItem('${id}', 'publications')">×</button>
        <div class="form-grid">
            <div class="field-full">
                <label>Publication Title</label>
                <input type="text" class="pub-title" placeholder="e.g. Advances in Distributed Routing Protocols" value="${data.title}">
            </div>
            <div>
                <label>Publisher / Journal</label>
                <input type="text" class="pub-publisher" placeholder="e.g. IEEE Transactions" value="${data.publisher}">
            </div>
            <div>
                <label>Date</label>
                <input type="text" class="pub-date" placeholder="e.g. October 2023" value="${data.date}">
            </div>
            <div class="field-full">
                <label>Short Description (Optional)</label>
                <input type="text" class="pub-desc" placeholder="Brief outline of findings or impact." value="${data.desc}">
            </div>
        </div>
    `;
    list.appendChild(div);
    attachInputListeners(div);
}

// --- Global Dynamic Remover ---
window.removeDynamicItem = function(id, arrayName) {
    const element = document.getElementById(id);
    if (element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(10px)';
        setTimeout(() => {
            element.remove();
            saveInputsToState();
            updateCoachDashboard();
            renderPreview();
        }, 200);
    }
};

// --- Setup Basic Event Handlers ---
function setupEventListeners() {
    // Zoom
    document.getElementById("btn-zoom-in").addEventListener("click", () => updateZoom(10));
    document.getElementById("btn-zoom-out").addEventListener("click", () => updateZoom(-10));
    
    // Core Toolbar actions
    document.getElementById("btn-load-demo").addEventListener("click", () => {
        resumeData = JSON.parse(JSON.stringify(DEMO_RESUME));
        loadStateIntoInputs();
        saveInputsToState();
        updateCoachDashboard();
        renderPreview();
    });

    document.getElementById("btn-clear").addEventListener("click", () => {
        if (confirm("Are you sure you want to clear all contents? This cannot be undone.")) {
            resumeData = JSON.parse(JSON.stringify(EMPTY_RESUME));
            loadStateIntoInputs();
            saveInputsToState();
            updateCoachDashboard();
            renderPreview();
        }
    });

    document.getElementById("btn-save").addEventListener("click", () => {
        const btn = document.getElementById("btn-save");
        if (btn.classList.contains("btn-loading")) return;
        
        btn.classList.add("btn-loading");
        const originalHTML = btn.innerHTML;
        
        btn.innerHTML = `
            <svg class="spinner-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite; margin-right: 4px;"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a10 10 0 0 1 8 4"></path></svg>
            Saving...
        `;
        
        saveInputsToState();
        
        setTimeout(() => {
            btn.innerHTML = `
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="color: white; animation: scaleUp 0.2s ease; margin-right: 4px;"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Saved!
            `;
            showToast("Resume changes saved successfully!");
            
            setTimeout(() => {
                btn.classList.remove("btn-loading");
                btn.innerHTML = originalHTML;
            }, 1200);
        }, 700);
    });

    document.getElementById("btn-export").addEventListener("click", () => {
        window.print();
    });

    // Customization selections
    const selectors = ["select-font", "select-theme", "select-spacing", "select-layout", "select-divider"];
    selectors.forEach(selectorId => {
        const el = document.getElementById(selectorId);
        el.addEventListener("change", () => {
            updateResumeAppearance();
        });
    });

    const selectBg = document.getElementById("select-bg");
    selectBg.addEventListener("change", () => {
        updateWorkspaceBackground();
    });

    // Coach Dashboard Collapsing
    const coachHeader = document.querySelector(".coach-header");
    if (coachHeader) {
        coachHeader.addEventListener("click", () => {
            document.querySelector(".coach-dashboard").classList.toggle("minimized");
        });
    }
    
    // Personal & Skills basic inputs keyup listeners
    const basicInputIds = [
        "input-fullName", "input-jobTitle", "input-email", "input-phone",
        "input-location", "input-linkedin", "input-website", "input-summary",
        "input-skills-tech", "input-skills-tools", "input-skills-soft"
    ];
    basicInputIds.forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener("input", () => {
            if (id === "input-phone") {
                el.value = el.value.replace(/\D/g, "").slice(0, 10);
            }
            saveInputsToState();
            updateCoachDashboard();
            renderPreview();
        });
    });

    const selectCountryCode = document.getElementById("select-country-code");
    if (selectCountryCode) {
        selectCountryCode.addEventListener("change", () => {
            saveInputsToState();
            updateCoachDashboard();
            renderPreview();
        });
    }
}

// --- Attach Key Listeners to Dynamic Sub-forms ---
function attachInputListeners(parentEl) {
    const inputs = parentEl.querySelectorAll("input, textarea");
    inputs.forEach(input => {
        input.addEventListener("input", () => {
            saveInputsToState();
            updateCoachDashboard();
            renderPreview();
        });
    });
}

// --- Update Resume Sheet Classes dynamically ---
function updateResumeAppearance() {
    const sheet = document.getElementById("resume-sheet");
    const font = document.getElementById("select-font").value;
    const theme = document.getElementById("select-theme").value;
    const spacing = document.getElementById("select-spacing").value;
    const layout = document.getElementById("select-layout").value;
    const divider = document.getElementById("select-divider").value;

    // Reset styles and add transition helper class
    sheet.className = `resume-sheet ${font} ${theme} ${spacing} ${layout} ${divider} theme-transitioning`;
    
    renderPreview();
    
    // Remove transitions class after the animation completes so typing remains instant
    setTimeout(() => {
        sheet.classList.remove("theme-transitioning");
    }, 400);
}

// --- Update App Workspace Background dynamically ---
function updateWorkspaceBackground() {
    const body = document.body;
    const selectBg = document.getElementById("select-bg").value;
    
    // Remove previous background classes
    body.classList.remove("bg-default", "bg-pink", "bg-blue", "bg-green", "bg-cream", "bg-dark");
    
    // Add selected
    body.classList.add(selectBg);
}


// --- Map State Data to Inputs ---
function loadStateIntoInputs() {
    // Basic Details
    document.getElementById("input-fullName").value = resumeData.personal.fullName || "";
    document.getElementById("input-jobTitle").value = resumeData.personal.jobTitle || "";
    document.getElementById("input-email").value = resumeData.personal.email || "";
    // Parse phone and set country code + local number
    const parsedPhone = parsePhoneNumber(resumeData.personal.phone || "");
    const selectCountryCode = document.getElementById("select-country-code");
    if (selectCountryCode) {
        selectCountryCode.value = parsedPhone.code;
    }
    document.getElementById("input-phone").value = parsedPhone.local || "";
    document.getElementById("input-location").value = resumeData.personal.location || "";
    document.getElementById("input-linkedin").value = resumeData.personal.linkedin || "";
    document.getElementById("input-website").value = resumeData.personal.website || "";
    document.getElementById("input-summary").value = resumeData.summary || "";
    
    // Skills
    document.getElementById("input-skills-tech").value = resumeData.skills.tech || "";
    document.getElementById("input-skills-tools").value = resumeData.skills.tools || "";
    document.getElementById("input-skills-soft").value = resumeData.skills.soft || "";

    // Clear dynamic containers
    document.getElementById("experience-list").innerHTML = "";
    document.getElementById("education-list").innerHTML = "";
    document.getElementById("projects-list").innerHTML = "";
    document.getElementById("certifications-list").innerHTML = "";
    document.getElementById("awards-list").innerHTML = "";
    document.getElementById("volunteer-list").innerHTML = "";
    document.getElementById("languages-list").innerHTML = "";
    document.getElementById("publications-list").innerHTML = "";

    // Repopulate dynamic lists
    if (resumeData.experience) resumeData.experience.forEach(item => addExperienceField(item));
    if (resumeData.education) resumeData.education.forEach(item => addEducationField(item));
    if (resumeData.projects) resumeData.projects.forEach(item => addProjectField(item));
    if (resumeData.certifications) resumeData.certifications.forEach(item => addCertificationField(item));
    if (resumeData.awards) resumeData.awards.forEach(item => addAwardField(item));
    if (resumeData.volunteer) resumeData.volunteer.forEach(item => addVolunteerField(item));
    if (resumeData.languages) resumeData.languages.forEach(item => addLanguageField(item));
    if (resumeData.publications) resumeData.publications.forEach(item => addPublicationField(item));
}

// --- Map Inputs to State Object and Auto-save ---
function saveInputsToState() {
    resumeData.personal = {
        fullName: document.getElementById("input-fullName").value,
        jobTitle: document.getElementById("input-jobTitle").value,
        email: document.getElementById("input-email").value,
        phone: document.getElementById("input-phone").value.trim() ? (document.getElementById("select-country-code").value + " " + document.getElementById("input-phone").value.trim()) : "",
        location: document.getElementById("input-location").value,
        linkedin: document.getElementById("input-linkedin").value,
        website: document.getElementById("input-website").value
    };
    
    resumeData.summary = document.getElementById("input-summary").value;
    
    resumeData.skills = {
        tech: document.getElementById("input-skills-tech").value,
        tools: document.getElementById("input-skills-tools").value,
        soft: document.getElementById("input-skills-soft").value
    };

    // Grab dynamic values from fields
    resumeData.experience = [];
    document.querySelectorAll("#experience-list .dynamic-item").forEach(item => {
        resumeData.experience.push({
            company: item.querySelector(".exp-company").value,
            role: item.querySelector(".exp-role").value,
            location: item.querySelector(".exp-location").value,
            dates: item.querySelector(".exp-dates").value,
            bullets: item.querySelector(".exp-bullets").value
        });
    });

    resumeData.education = [];
    document.querySelectorAll("#education-list .dynamic-item").forEach(item => {
        resumeData.education.push({
            school: item.querySelector(".edu-school").value,
            degree: item.querySelector(".edu-degree").value,
            location: item.querySelector(".edu-location").value,
            dates: item.querySelector(".edu-dates").value
        });
    });

    resumeData.projects = [];
    document.querySelectorAll("#projects-list .dynamic-item").forEach(item => {
        resumeData.projects.push({
            title: item.querySelector(".proj-title").value,
            role: item.querySelector(".proj-role").value,
            tech: item.querySelector(".proj-tech").value,
            bullets: item.querySelector(".proj-bullets").value
        });
    });

    resumeData.certifications = [];
    document.querySelectorAll("#certifications-list .dynamic-item").forEach(item => {
        resumeData.certifications.push({
            name: item.querySelector(".cert-name").value,
            issuer: item.querySelector(".cert-issuer").value,
            date: item.querySelector(".cert-date").value
        });
    });

    resumeData.awards = [];
    document.querySelectorAll("#awards-list .dynamic-item").forEach(item => {
        resumeData.awards.push({
            title: item.querySelector(".award-title").value,
            issuer: item.querySelector(".award-issuer").value,
            date: item.querySelector(".award-date").value
        });
    });

    resumeData.volunteer = [];
    document.querySelectorAll("#volunteer-list .dynamic-item").forEach(item => {
        resumeData.volunteer.push({
            role: item.querySelector(".vol-role").value,
            org: item.querySelector(".vol-org").value,
            dates: item.querySelector(".vol-dates").value,
            desc: item.querySelector(".vol-desc").value
        });
    });

    resumeData.languages = [];
    document.querySelectorAll("#languages-list .dynamic-item").forEach(item => {
        resumeData.languages.push({
            language: item.querySelector(".lang-name").value,
            proficiency: item.querySelector(".lang-prof").value
        });
    });

    resumeData.publications = [];
    document.querySelectorAll("#publications-list .dynamic-item").forEach(item => {
        resumeData.publications.push({
            title: item.querySelector(".pub-title").value,
            publisher: item.querySelector(".pub-publisher").value,
            date: item.querySelector(".pub-date").value,
            desc: item.querySelector(".pub-desc").value
        });
    });

    // Save to LocalStorage
    localStorage.setItem(getUserKey("resume_data"), JSON.stringify(resumeData));
}

// --- Live Career Coach Optimization Dashboard ---
function updateCoachDashboard() {
    if (!document.getElementById("coach-score")) return;
    let score = 0;
    let errors = [];
    
    // Convert full resume values into single searchable string for pronoun checks
    const fullText = JSON.stringify(resumeData).toLowerCase();
    
    // 1. Pronoun Check (Negative weight / rule)
    const pronouns = ["\\bi\\b", "\\bme\\b", "\\bmy\\b", "\\bmine\\b", "\\bmyself\\b", "\\bwe\\b", "\\bour\\b", "\\bus\\b"];
    const foundPronouns = [];
    pronouns.forEach(p => {
        const regex = new RegExp(p, "g");
        if (regex.test(fullText)) {
            const match = p.replace("\\b", "").replace("\\b", "");
            foundPronouns.push(match);
        }
    });

    const checkPronounsEl = document.getElementById("check-pronouns");
    const pronounsStatus = checkPronounsEl.querySelector(".check-status");
    const pronounsDesc = checkPronounsEl.querySelector(".check-sub");
    
    if (foundPronouns.length > 0) {
        pronounsStatus.className = "check-status status-danger";
        pronounsStatus.textContent = "✗";
        pronounsDesc.innerHTML = `Avoid personal pronouns. Found: <strong>${foundPronouns.join(", ")}</strong>`;
        // Score deduction / capping
    } else {
        pronounsStatus.className = "check-status status-success";
        pronounsStatus.textContent = "✓";
        pronounsDesc.textContent = 'No personal pronouns ("I", "my", "me", "we") detected.';
        score += 25;
    }

    // 2. Action Verb Check
    // Compile bullet lines
    let allBullets = [];
    resumeData.experience.forEach(exp => {
        if (exp.bullets) allBullets.push(...exp.bullets.split("\n"));
    });
    resumeData.projects.forEach(proj => {
        if (proj.bullets) allBullets.push(...proj.bullets.split("\n"));
    });
    allBullets = allBullets.map(b => b.trim()).filter(b => b.length > 0);

    // List of active verbs
    const activeVerbs = ["spearheaded", "architected", "engineered", "orchestrated", "designed", "developed", "optimized", "streamlined", "formulated", "synthesized", "directed", "managed", "delivered", "implemented", "accelerated", "cut", "decreased", "increased", "maximized", "negotiated", "saved", "trimmed", "pioneered", "launched"];
    const weakStarters = ["responsible for", "helped with", "worked on", "assisted in", "managed to"];

    let weakCount = 0;
    let activeCount = 0;

    allBullets.forEach(b => {
        const lowerBullet = b.toLowerCase();
        
        // Check weak starters
        weakStarters.forEach(w => {
            if (lowerBullet.startsWith(w)) weakCount++;
        });

        // Check first word against active verbs list
        const firstWord = lowerBullet.split(" ")[0].replace(/[^a-zA-Z]/g, "");
        if (activeVerbs.includes(firstWord)) activeCount++;
    });

    const checkVerbsEl = document.getElementById("check-verbs");
    const verbsStatus = checkVerbsEl.querySelector(".check-status");
    const verbsDesc = checkVerbsEl.querySelector(".check-sub");

    if (allBullets.length === 0) {
        verbsStatus.className = "check-status status-warning";
        verbsStatus.textContent = "⚠";
        verbsDesc.textContent = "Add work experience bullets to verify active verb usage.";
    } else if (weakCount > 0) {
        verbsStatus.className = "check-status status-danger";
        verbsStatus.textContent = "✗";
        verbsDesc.innerHTML = `Found <strong>${weakCount}</strong> weak bullet starters (e.g., "Responsible for"). Start with active verbs.`;
    } else if (activeCount < Math.ceil(allBullets.length * 0.5)) {
        verbsStatus.className = "check-status status-warning";
        verbsStatus.textContent = "⚠";
        verbsDesc.innerHTML = `Only ${activeCount}/${allBullets.length} bullets start with highly recommended action verbs.`;
        score += 15;
    } else {
        verbsStatus.className = "check-status status-success";
        verbsStatus.textContent = "✓";
        verbsDesc.textContent = `Excellent. Strong verbs start the majority of your experience bullets.`;
        score += 25;
    }

    // 3. Quantification Check
    // Check for percentages (%), numbers (e.g. 5+, 15, $100K, 2.5M) inside bullet descriptions or summary
    const quantRegex = /\b\d+%|\b\d+\s*(?:\+|-|M|K|B|x|years|months|daily|daily requests|servers|users|developers)\b|\$\d+(?:\.\d+)?\s*(?:M|K|B)?/gi;
    let quantMatches = 0;
    
    // Analyze Summary
    const summaryMatch = (resumeData.summary || "").match(quantRegex);
    if (summaryMatch) quantMatches += summaryMatch.length;
    
    // Analyze bullets
    allBullets.forEach(b => {
        const match = b.match(quantRegex);
        if (match) quantMatches += match.length;
    });

    const checkQuantEl = document.getElementById("check-quantification");
    const quantStatus = checkQuantEl.querySelector(".check-status");
    const quantDesc = checkQuantEl.querySelector(".check-sub");

    if (quantMatches === 0) {
        quantStatus.className = "check-status status-danger";
        quantStatus.textContent = "✗";
        quantDesc.textContent = "No metrics found. Quantify achievements with percentages, currency, or counts.";
    } else if (quantMatches < 3) {
        quantStatus.className = "check-status status-warning";
        quantStatus.textContent = "⚠";
        quantDesc.innerHTML = `Low quantification. Found only <strong>${quantMatches}</strong> metric(s). Aim for 3+ across experience.`;
        score += 15;
    } else {
        quantStatus.className = "check-status status-success";
        quantStatus.textContent = "✓";
        quantDesc.innerHTML = `High impact! Found <strong>${quantMatches}</strong> quantified metrics in your experience points.`;
        score += 35;
    }

    // 4. Essential Completeness
    if (resumeData.personal.fullName && resumeData.personal.email && resumeData.personal.jobTitle && resumeData.summary && resumeData.skills.tech) {
        score += 15;
    }

    // Update Progress Bar
    score = Math.min(100, Math.max(0, score));
    document.getElementById("coach-score").textContent = `${score}%`;
    document.getElementById("coach-progress").style.width = `${score}%`;
}

// --- Render Live Preview Sheet ---
function renderPreview() {
    const sheet = document.getElementById("resume-sheet");
    const layout = document.getElementById("select-layout").value;
    
    const p = resumeData.personal;
    
    // Construct Personal Header HTML
    const includePhoto = userProfile.includePhoto && userProfile.avatarUrl;
    const sizeVal = userProfile.photoSize || 80;
    const headerHtml = `
        <div class="resume-header ${includePhoto ? 'has-photo' : ''}">
            ${includePhoto ? `<img src="${userProfile.avatarUrl}" class="resume-header-avatar" style="width: ${sizeVal}px; height: ${sizeVal}px;">` : ""}
            <div class="resume-header-text">
                <h1>${p.fullName || "Your Full Name"}</h1>
                <div class="title">${p.jobTitle || "Your Target Job Title"}</div>
                <div class="contact-row">
                    ${p.email ? `<span>${p.email}</span>` : ""}
                    ${p.phone ? `<span>${p.phone}</span>` : ""}
                    ${p.location ? `<span>${p.location}</span>` : ""}
                    ${p.linkedin ? `<span>${p.linkedin}</span>` : ""}
                    ${p.website ? `<span>${p.website}</span>` : ""}
                </div>
            </div>
        </div>
    `;

    // Construct Sections helper HTML
    const summaryHtml = resumeData.summary ? `
        <div class="resume-section">
            <h2 class="resume-section-title">Summary</h2>
            <p class="resume-summary-text">${resumeData.summary}</p>
        </div>
    ` : "";

    const experienceHtml = resumeData.experience && resumeData.experience.length > 0 ? `
        <div class="resume-section">
            <h2 class="resume-section-title">Work Experience</h2>
            ${resumeData.experience.map(exp => `
                <div class="resume-item">
                    <div class="resume-item-header">
                        <span>${exp.role || "Job Title"}</span>
                        <span>${exp.dates || "Duration"}</span>
                    </div>
                    <div class="resume-item-subheader">
                        <span>${exp.company || "Company"}</span>
                        <span>${exp.location || "Location"}</span>
                    </div>
                    ${exp.bullets ? `
                        <ul class="resume-item-bullets">
                            ${exp.bullets.split("\n").filter(b => b.trim().length > 0).map(b => `<li>${b.trim()}</li>`).join("")}
                        </ul>
                    ` : ""}
                </div>
            `).join("")}
        </div>
    ` : "";

    const educationHtml = resumeData.education && resumeData.education.length > 0 ? `
        <div class="resume-section">
            <h2 class="resume-section-title">Education</h2>
            ${resumeData.education.map(edu => `
                <div class="resume-item">
                    <div class="resume-item-header">
                        <span>${edu.degree || "Degree"}</span>
                        <span>${edu.dates || "Graduation"}</span>
                    </div>
                    <div class="resume-item-subheader">
                        <span>${edu.school || "School"}</span>
                        <span>${edu.location || "Location"}</span>
                    </div>
                </div>
            `).join("")}
        </div>
    ` : "";

    const skillsHtml = (resumeData.skills.tech || resumeData.skills.tools || resumeData.skills.soft) ? `
        <div class="resume-section">
            <h2 class="resume-section-title">Skills</h2>
            <div class="resume-skills-grid">
                ${resumeData.skills.tech ? `
                    <div class="resume-skills-row">
                        <strong>Technical Skills:</strong> ${resumeData.skills.tech}
                    </div>
                ` : ""}
                ${resumeData.skills.tools ? `
                    <div class="resume-skills-row">
                        <strong>Tools & Tech:</strong> ${resumeData.skills.tools}
                    </div>
                ` : ""}
                ${resumeData.skills.soft ? `
                    <div class="resume-skills-row">
                        <strong>Core Competencies:</strong> ${resumeData.skills.soft}
                    </div>
                ` : ""}
            </div>
        </div>
    ` : "";

    const projectsHtml = resumeData.projects && resumeData.projects.length > 0 ? `
        <div class="resume-section">
            <h2 class="resume-section-title">Projects</h2>
            ${resumeData.projects.map(proj => `
                <div class="resume-item">
                    <div class="resume-item-header">
                        <span>${proj.title || "Project Title"}</span>
                        <span>${proj.role || "Role"}</span>
                    </div>
                    ${proj.tech ? `<div class="resume-item-subheader" style="font-style:normal;"><strong>Technologies:</strong> ${proj.tech}</div>` : ""}
                    ${proj.bullets ? `
                        <ul class="resume-item-bullets">
                            ${proj.bullets.split("\n").filter(b => b.trim().length > 0).map(b => `<li>${b.trim()}</li>`).join("")}
                        </ul>
                    ` : ""}
                </div>
            `).join("")}
        </div>
    ` : "";

    const certsHtml = resumeData.certifications && resumeData.certifications.length > 0 ? `
        <div class="resume-section">
            <h2 class="resume-section-title">Certifications</h2>
            <ul class="resume-inline-list">
                ${resumeData.certifications.map(c => `
                    <li><strong>${c.name || "Certification"}</strong> – ${c.issuer || "Issuer"} (${c.date || "Year"})</li>
                `).join("")}
            </ul>
        </div>
    ` : "";

    const awardsHtml = resumeData.awards && resumeData.awards.length > 0 ? `
        <div class="resume-section">
            <h2 class="resume-section-title">Honors & Awards</h2>
            <ul class="resume-inline-list">
                ${resumeData.awards.map(a => `
                    <li><strong>${a.title || "Award"}</strong> – ${a.issuer || "Organizer"} (${a.date || "Year"})</li>
                `).join("")}
            </ul>
        </div>
    ` : "";

    const volunteerHtml = resumeData.volunteer && resumeData.volunteer.length > 0 ? `
        <div class="resume-section">
            <h2 class="resume-section-title">Volunteer Work</h2>
            ${resumeData.volunteer.map(v => `
                <div class="resume-item">
                    <div class="resume-item-header">
                        <span>${v.role || "Volunteer"}</span>
                        <span>${v.dates || "Dates"}</span>
                    </div>
                    <div class="resume-item-subheader">
                        <span>${v.org || "Organization"}</span>
                    </div>
                    ${v.desc ? `<p style="font-size:0.9rem; margin-top:0.15rem; text-align:justify;">${v.desc}</p>` : ""}
                </div>
            `).join("")}
        </div>
    ` : "";

    const languagesHtml = resumeData.languages && resumeData.languages.length > 0 ? `
        <div class="resume-section">
            <h2 class="resume-section-title">Languages</h2>
            <ul class="resume-inline-list" style="margin-left: 1rem; list-style-type: disc;">
                ${resumeData.languages.map(l => `
                    <li>${l.language || "Language"}: <em>${l.proficiency || "Proficiency"}</em></li>
                `).join("")}
            </ul>
        </div>
    ` : "";

    const publicationsHtml = resumeData.publications && resumeData.publications.length > 0 ? `
        <div class="resume-section">
            <h2 class="resume-section-title">Publications</h2>
            ${resumeData.publications.map(pub => `
                <div class="resume-item">
                    <div class="resume-item-header">
                        <span>${pub.title || "Paper Title"}</span>
                        <span>${pub.date || "Date"}</span>
                    </div>
                    <div class="resume-item-subheader">
                        <span>${pub.publisher || "Publisher"}</span>
                    </div>
                    ${pub.desc ? `<p style="font-size:0.9rem; margin-top:0.15rem; text-align:justify;">${pub.desc}</p>` : ""}
                </div>
            `).join("")}
        </div>
    ` : "";


    // Render according to layout template selected
    if (layout === "layout-sidebar" || layout === "layout-creative-left" || layout === "layout-modern-minimalist") {
        sheet.innerHTML = `
            ${headerHtml}
            <div class="sidebar-col">
                ${skillsHtml}
                ${languagesHtml}
                ${certsHtml}
                ${awardsHtml}
            </div>
            <div class="main-col">
                ${summaryHtml}
                ${experienceHtml}
                ${projectsHtml}
                ${volunteerHtml}
                ${publicationsHtml}
                ${educationHtml}
            </div>
        `;
    } else if (layout === "layout-creative-right") {
        sheet.innerHTML = `
            ${headerHtml}
            <div class="main-col">
                ${summaryHtml}
                ${experienceHtml}
                ${projectsHtml}
                ${volunteerHtml}
                ${publicationsHtml}
                ${educationHtml}
            </div>
            <div class="sidebar-col">
                ${skillsHtml}
                ${languagesHtml}
                ${certsHtml}
                ${awardsHtml}
            </div>
        `;
    } else if (layout === "layout-asymmetric") {
        sheet.innerHTML = `
            ${headerHtml}
            <div class="split-col-wrap">
                <div class="sidebar-col">
                    ${skillsHtml}
                    ${languagesHtml}
                    ${certsHtml}
                </div>
                <div class="main-col">
                    ${summaryHtml}
                    ${experienceHtml}
                    ${projectsHtml}
                </div>
            </div>
            <div class="full-width-footer">
                ${educationHtml}
                ${volunteerHtml}
                ${awardsHtml}
                ${publicationsHtml}
            </div>
        `;
    } else if (layout === "layout-hybrid") {
        sheet.innerHTML = `
            ${headerHtml}
            <div class="summary-top-card">
                ${summaryHtml}
            </div>
            <div class="split-col-wrap">
                <div class="main-col">
                    ${experienceHtml}
                    ${projectsHtml}
                </div>
                <div class="sidebar-col">
                    ${educationHtml}
                    ${skillsHtml}
                    ${certsHtml}
                    ${awardsHtml}
                    ${languagesHtml}
                    ${volunteerHtml}
                    ${publicationsHtml}
                </div>
            </div>
        `;
    } else {
        // Linear rendering for standard, modern, minimalist, executive, etc.
        sheet.innerHTML = `
            ${headerHtml}
            ${summaryHtml}
            ${experienceHtml}
            ${educationHtml}
            ${skillsHtml}
            ${projectsHtml}
            ${certsHtml}
            ${awardsHtml}
            ${volunteerHtml}
            ${languagesHtml}
            ${publicationsHtml}
        `;
    }
    
    // Update pagination page-wise rendering
    if (typeof updatePagePagination === "function") {
        updatePagePagination();
    }
    
    // Dynamic mobile scaling adjust if active
    if (typeof adjustMobilePreviewScale === "function") {
        adjustMobilePreviewScale();
    }
}

// --- Setup User Dashboard and Settings logic ---
function setupUserDashboard() {
    // 1. Load initial profile state to UI
    applyProfileStateToUI();
    
    // 2. Setup trigger widgets
    const trigger = document.getElementById("user-menu-trigger");
    const dropdown = document.getElementById("user-dropdown");
    
    trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("open");
        trigger.classList.toggle("active");
    });
    
    document.addEventListener("click", () => {
        dropdown.classList.remove("open");
        trigger.classList.remove("active");
    });
    
    // 3. Dropdown Menu Clicks
    document.getElementById("menu-btn-profile").addEventListener("click", () => {
        openDashboardModal("tab-profile");
    });
    document.getElementById("menu-btn-password").addEventListener("click", () => {
        openDashboardModal("tab-security");
    });
    document.getElementById("menu-btn-logout").addEventListener("click", () => {
        if (confirm("Are you sure you want to log out?")) {
            localStorage.removeItem("antigravity_current_user");
            window.location.reload();
        }
    });
    
    // Modal Close
    document.getElementById("btn-close-dashboard").addEventListener("click", closeDashboardModal);
    document.getElementById("btn-close-dashboard-cancel").addEventListener("click", closeDashboardModal);
    document.getElementById("btn-save-dashboard").addEventListener("click", saveDashboardChanges);
    
    // Tab switching
    const tabBtns = document.querySelectorAll(".modal-tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const targetTab = btn.getAttribute("data-tab");
            document.querySelectorAll(".modal-tab-content").forEach(content => {
                content.classList.remove("active");
            });
            document.getElementById(targetTab).classList.add("active");
        });
    });
    
    // 4. File Uploader Drag & Drop / Click
    const dropzone = document.getElementById("avatar-dropzone");
    const fileInput = document.getElementById("avatar-file-input");
    const previewImg = document.getElementById("modal-avatar-preview");
    
    dropzone.addEventListener("click", () => fileInput.click());
    
    fileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) handleAvatarFile(file, previewImg);
    });

    // Remove photo action handler
    document.getElementById("btn-remove-avatar").addEventListener("click", () => {
        userProfile.avatarUrl = ""; // Clear temporary base64 state
        previewImg.src = DEFAULT_AVATAR; // Show default placeholder in modal
        const dbInclude = document.getElementById("db-input-includePhoto");
        if (dbInclude) dbInclude.checked = false;
    });
    
    dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.classList.add("dragover");
    });
    
    dropzone.addEventListener("dragleave", () => {
        dropzone.classList.remove("dragover");
    });
    
    dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
        const file = e.dataTransfer.files[0];
        if (file) handleAvatarFile(file, previewImg);
    });
    
    // 5. Password Reset strength gauge & match validation
    const newPassInput = document.getElementById("db-input-newPass");
    const confirmPassInput = document.getElementById("db-input-confirmPass");
    const savePassBtn = document.getElementById("btn-save-password");
    
    newPassInput.addEventListener("input", () => {
        const password = newPassInput.value;
        const score = checkPasswordStrength(password);
        updateStrengthMeterUI(score);
        validatePasswordMatch(newPassInput.value, confirmPassInput.value, savePassBtn);
    });
    
    confirmPassInput.addEventListener("input", () => {
        validatePasswordMatch(newPassInput.value, confirmPassInput.value, savePassBtn);
    });
    
    savePassBtn.addEventListener("click", () => {
        if (currentUser.isGuest) {
            alert("Guest accounts cannot change passwords.");
            return;
        }
        
        const oldPass = document.getElementById("db-input-oldPass").value;
        const newPass = newPassInput.value;
        
        const userIndex = registeredUsers.findIndex(u => u.email === currentUser.email);
        if (userIndex !== -1) {
            if (registeredUsers[userIndex].password !== oldPass) {
                alert("Current password is incorrect.");
                return;
            }
            
            registeredUsers[userIndex].password = newPass;
            localStorage.setItem("antigravity_registered_users", JSON.stringify(registeredUsers));
            alert("Password successfully reset!");
            
            document.getElementById("db-input-oldPass").value = "";
            newPassInput.value = "";
            confirmPassInput.value = "";
            updateStrengthMeterUI(0);
            savePassBtn.disabled = true;
            document.getElementById("password-match-msg").textContent = "";
        } else {
            alert("Error: User account not found.");
        }
    });
    
    // Modal photo size slider listener
    const dbSlider = document.getElementById("db-input-photoSize");
    const dbLabel = document.getElementById("db-photo-size-value");
    if (dbSlider && dbLabel) {
        dbSlider.addEventListener("input", (e) => {
            const val = e.target.value;
            dbLabel.textContent = `${val}px`;
            userProfile.photoSize = parseInt(val, 10);
            
            // Sync sidebar slider
            const sidebarSlider = document.getElementById("personal-input-photoSize");
            const sidebarLabel = document.getElementById("photo-size-value");
            if (sidebarSlider) sidebarSlider.value = val;
            if (sidebarLabel) sidebarLabel.textContent = `${val}px`;
            
            // Save immediately
            localStorage.setItem(getUserKey("user_profile"), JSON.stringify(userProfile));
            // Re-render preview
            renderPreview();
        });
    }
}

function handleAvatarFile(file, previewImg) {
    if (!file.type.startsWith("image/")) {
        alert("Please upload a valid image file.");
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        const base64 = e.target.result;
        previewImg.src = base64;
        userProfile.avatarUrl = base64; // Save base64 string to temporary state
        
        // Auto-check display photo checkbox in modal
        const dbInclude = document.getElementById("db-input-includePhoto");
        if (dbInclude) dbInclude.checked = true;
    };
    reader.readAsDataURL(file);
}

function checkPasswordStrength(password) {
    let score = 0;
    if (!password) return 0;
    
    const rules = {
        length: password.length >= 8,
        casing: /[a-z]/.test(password) && /[A-Z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };
    
    for (const rule in rules) {
        const el = document.getElementById(`rule-${rule}`);
        if (rules[rule]) {
            score++;
            el.classList.add("valid");
        } else {
            el.classList.remove("valid");
        }
    }
    return score;
}

function updateStrengthMeterUI(score) {
    const fill = document.getElementById("strength-fill");
    const label = document.getElementById("strength-label");
    
    const colors = ["#cbd5e1", "#ef4444", "#f59e0b", "#eab308", "#10b981"];
    const labels = ["None", "Weak", "Fair", "Good", "Strong"];
    
    fill.style.width = `${(score / 4) * 100}%`;
    fill.style.backgroundColor = colors[score];
    label.textContent = `Password Strength: ${labels[score]}`;
}

function validatePasswordMatch(pass, confirmPass, saveBtn) {
    const msg = document.getElementById("password-match-msg");
    if (!confirmPass) {
        msg.textContent = "";
        saveBtn.disabled = true;
        return;
    }
    
    if (pass === confirmPass) {
        msg.textContent = "Passwords match";
        msg.className = "validation-msg success";
        const score = checkPasswordStrength(pass);
        saveBtn.disabled = (score < 3); // Must be at least Good strength to reset
    } else {
        msg.textContent = "Passwords do not match";
        msg.className = "validation-msg error";
        saveBtn.disabled = true;
    }
}

function applyProfileStateToUI() {
    document.getElementById("header-avatar").src = userProfile.avatarUrl || DEFAULT_AVATAR;
    document.getElementById("header-user-name").textContent = `${userProfile.firstName} ${userProfile.lastName}`;
    
    document.getElementById("db-input-firstName").value = userProfile.firstName;
    document.getElementById("db-input-lastName").value = userProfile.lastName;
    document.getElementById("db-input-email").value = userProfile.email;
    document.getElementById("db-input-jobTitle").value = userProfile.jobTitle;
    document.getElementById("db-input-includePhoto").checked = userProfile.includePhoto;
    document.getElementById("modal-avatar-preview").src = userProfile.avatarUrl || DEFAULT_AVATAR;
    
    // Photo size sync
    const sizeVal = userProfile.photoSize || 80;
    const personalSizeSlider = document.getElementById("personal-input-photoSize");
    if (personalSizeSlider) personalSizeSlider.value = sizeVal;
    const personalSizeValue = document.getElementById("photo-size-value");
    if (personalSizeValue) personalSizeValue.textContent = `${sizeVal}px`;
    
    const dbSizeSlider = document.getElementById("db-input-photoSize");
    if (dbSizeSlider) dbSizeSlider.value = sizeVal;
    const dbSizeValue = document.getElementById("db-photo-size-value");
    if (dbSizeValue) dbSizeValue.textContent = `${sizeVal}px`;
    
    // Sidebar elements sync
    const personalAvatar = document.getElementById("personal-avatar-preview");
    if (personalAvatar) personalAvatar.src = userProfile.avatarUrl || DEFAULT_AVATAR;
    const personalInclude = document.getElementById("personal-input-includePhoto");
    if (personalInclude) personalInclude.checked = userProfile.includePhoto;
}

function setupSidebarAvatarEditor() {
    const uploadBtn = document.getElementById("btn-upload-personal-avatar");
    const fileInput = document.getElementById("personal-avatar-file-input");
    const removeBtn = document.getElementById("btn-remove-personal-avatar");
    const includeCheckbox = document.getElementById("personal-input-includePhoto");
    
    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener("click", () => fileInput.click());
    }
    
    if (fileInput) {
        fileInput.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                if (!file.type.startsWith("image/")) {
                    alert("Please upload a valid image file.");
                    return;
                }
                const reader = new FileReader();
                reader.onload = (event) => {
                    const base64 = event.target.result;
                    userProfile.avatarUrl = base64;
                    userProfile.includePhoto = true; // Auto-enable display when uploaded
                    // Save immediately
                    localStorage.setItem(getUserKey("user_profile"), JSON.stringify(userProfile));
                    // Sync
                    applyProfileStateToUI();
                    // Re-render
                    renderPreview();
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    if (removeBtn) {
        removeBtn.addEventListener("click", () => {
            userProfile.avatarUrl = "";
            userProfile.includePhoto = false; // Auto-disable display when removed
            // Save immediately
            localStorage.setItem(getUserKey("user_profile"), JSON.stringify(userProfile));
            // Sync
            applyProfileStateToUI();
            // Re-render
            renderPreview();
        });
    }
    
    if (includeCheckbox) {
        includeCheckbox.addEventListener("change", () => {
            userProfile.includePhoto = includeCheckbox.checked;
            // Save immediately
            localStorage.setItem(getUserKey("user_profile"), JSON.stringify(userProfile));
            // Sync dashboard modal checkbox to match
            const dbInclude = document.getElementById("db-input-includePhoto");
            if (dbInclude) dbInclude.checked = userProfile.includePhoto;
            // Re-render
            renderPreview();
        });
    }
    
    // Photo size slider listener
    const sizeSlider = document.getElementById("personal-input-photoSize");
    const sizeLabel = document.getElementById("photo-size-value");
    if (sizeSlider && sizeLabel) {
        sizeSlider.addEventListener("input", (e) => {
            const val = e.target.value;
            sizeLabel.textContent = `${val}px`;
            userProfile.photoSize = parseInt(val, 10);
            
            // Sync dashboard modal slider to match
            const dbSlider = document.getElementById("db-input-photoSize");
            const dbLabel = document.getElementById("db-photo-size-value");
            if (dbSlider) dbSlider.value = val;
            if (dbLabel) dbLabel.textContent = `${val}px`;
            
            // Save immediately
            localStorage.setItem(getUserKey("user_profile"), JSON.stringify(userProfile));
            // Re-render preview
            renderPreview();
        });
    }
}


function openDashboardModal(defaultTab = "tab-profile") {
    // Populate stats
    document.getElementById("stat-experience-count").textContent = resumeData.experience ? resumeData.experience.length : 0;
    document.getElementById("stat-project-count").textContent = resumeData.projects ? resumeData.projects.length : 0;
    
    // Save date timestamp
    const dateObj = new Date();
    document.getElementById("stat-save-date").textContent = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Handle guest view in security tab
    if (currentUser && currentUser.isGuest) {
        document.getElementById("db-input-oldPass").disabled = true;
        document.getElementById("db-input-newPass").disabled = true;
        document.getElementById("db-input-confirmPass").disabled = true;
        document.getElementById("btn-save-password").disabled = true;
        document.getElementById("password-match-msg").textContent = "Guest accounts do not have passwords. Register an account to set a password.";
        document.getElementById("password-match-msg").className = "validation-msg error";
    } else {
        document.getElementById("db-input-oldPass").disabled = false;
        document.getElementById("db-input-newPass").disabled = false;
        document.getElementById("db-input-confirmPass").disabled = false;
        document.getElementById("password-match-msg").textContent = "";
    }
    
    // Switch to tab
    const tabBtns = document.querySelectorAll(".modal-tab-btn");
    tabBtns.forEach(btn => btn.classList.remove("active"));
    const activeBtn = document.querySelector(`.modal-tab-btn[data-tab="${defaultTab}"]`);
    if (activeBtn) activeBtn.classList.add("active");
    
    document.querySelectorAll(".modal-tab-content").forEach(content => content.classList.remove("active"));
    document.getElementById(defaultTab).classList.add("active");
    
    // Open modal
    document.getElementById("dashboard-modal").classList.add("open");
}

function closeDashboardModal() {
    document.getElementById("dashboard-modal").classList.remove("open");
    applyProfileStateToUI(); // Revert temporary image uploads if closed without save
}

function saveDashboardChanges() {
    const fName = document.getElementById("db-input-firstName").value.trim();
    const lName = document.getElementById("db-input-lastName").value.trim();
    const email = document.getElementById("db-input-email").value.trim();
    const jobTitle = document.getElementById("db-input-jobTitle").value.trim();
    const includePhoto = document.getElementById("db-input-includePhoto").checked;
    const photoSize = parseInt(document.getElementById("db-input-photoSize").value, 10);
    
    if (!fName || !lName || !email) {
        alert("Please fill in all mandatory personal details.");
        return;
    }
    
    userProfile.firstName = fName;
    userProfile.lastName = lName;
    userProfile.email = email;
    userProfile.jobTitle = jobTitle;
    userProfile.includePhoto = includePhoto;
    userProfile.photoSize = photoSize;
    
    // Save to local storage
    localStorage.setItem(getUserKey("user_profile"), JSON.stringify(userProfile));
    
    // Sync UI elements across application
    applyProfileStateToUI();
    
    // Sync into resume inputs & state!
    document.getElementById("input-fullName").value = `${fName} ${lName}`;
    document.getElementById("input-jobTitle").value = jobTitle;
    document.getElementById("input-email").value = email;
    
    saveInputsToState();
    updateCoachDashboard();
    updateResumeAppearance();
    
    document.getElementById("dashboard-modal").classList.remove("open");
}

function showToast(message) {
    const toast = document.getElementById("toast-save");
    document.getElementById("toast-message").textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function initializeCustomDropdowns() {
    const nativeSelects = document.querySelectorAll(".control-group select");
    
    nativeSelects.forEach(select => {
        if (select.classList.contains("hidden-select")) return;
        
        const wrapper = document.createElement("div");
        wrapper.className = "custom-select-wrapper";
        
        const trigger = document.createElement("div");
        trigger.className = "custom-select-trigger";
        
        const triggerText = document.createElement("span");
        const selectedOption = select.options[select.selectedIndex];
        triggerText.textContent = selectedOption ? selectedOption.textContent : "";
        
        const chevron = document.createElement("span");
        chevron.className = "chevron";
        chevron.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>`;
        
        trigger.appendChild(triggerText);
        trigger.appendChild(chevron);
        
        const optionsContainer = document.createElement("div");
        optionsContainer.className = "custom-select-options";
        
        Array.from(select.options).forEach(opt => {
            const customOption = document.createElement("div");
            customOption.className = "custom-select-option";
            if (opt.selected) customOption.classList.add("selected");
            customOption.textContent = opt.textContent;
            customOption.setAttribute("data-value", opt.value);
            
            customOption.addEventListener("click", (e) => {
                e.stopPropagation();
                
                optionsContainer.querySelectorAll(".custom-select-option").forEach(el => {
                    el.classList.remove("selected");
                });
                customOption.classList.add("selected");
                
                triggerText.textContent = opt.textContent;
                select.value = opt.value;
                select.dispatchEvent(new Event("change"));
                wrapper.classList.remove("open");
            });
            
            optionsContainer.appendChild(customOption);
        });
        
        trigger.addEventListener("click", (e) => {
            e.stopPropagation();
            document.querySelectorAll(".custom-select-wrapper").forEach(w => {
                if (w !== wrapper) w.classList.remove("open");
            });
            wrapper.classList.toggle("open");
        });
        
        wrapper.appendChild(trigger);
        wrapper.appendChild(optionsContainer);
        select.classList.add("hidden-select");
        select.parentNode.insertBefore(wrapper, select);
        
        // Sync custom dropdown when native select is changed programmatically
        select.addEventListener("change", () => {
            const selectedOpt = select.options[select.selectedIndex];
            if (selectedOpt) {
                triggerText.textContent = selectedOpt.textContent;
                optionsContainer.querySelectorAll(".custom-select-option").forEach(el => {
                    if (el.getAttribute("data-value") === select.value) {
                        el.classList.add("selected");
                    } else {
                        el.classList.remove("selected");
                    }
                });
            }
        });
    });
    
    document.addEventListener("click", () => {
        document.querySelectorAll(".custom-select-wrapper").forEach(w => {
            w.classList.remove("open");
        });
    });
}

// ==========================================================================
// AI Review Collection Chat Assistant Logic
// ==========================================================================
function initializeChatAssistant() {
    const toggleBtn = document.getElementById("chat-widget-toggle");
    const closeBtn = document.getElementById("btn-close-chat");
    const panel = document.getElementById("chat-widget-panel");
    const form = document.getElementById("chat-input-form");
    const input = document.getElementById("chat-input-text");
    const messagesContainer = document.getElementById("chat-messages-container");
    const badge = toggleBtn ? toggleBtn.querySelector(".chat-badge") : null;

    if (!toggleBtn || !panel || !form || !messagesContainer) return;

    // Enable horizontal scroll on mouse wheel scroll for suggestion chips
    const suggestionsContainer = panel.querySelector(".chat-suggestions");
    if (suggestionsContainer) {
        suggestionsContainer.addEventListener("wheel", (e) => {
            if (e.deltaY !== 0) {
                e.preventDefault();
                suggestionsContainer.scrollLeft += e.deltaY;
            }
        });
    }

    let reviewState = {
        step: 0, // 0 = idle/intro, 1 = awaiting rating, 2 = awaiting comment
        rating: null,
        comment: null
    };

    // Toggle Chat Window
    toggleBtn.addEventListener("click", () => {
        panel.classList.toggle("open");
        if (badge) badge.style.display = "none";
        
        if (panel.classList.contains("open")) {
            setTimeout(() => input.focus(), 150);
            scrollToBottom();
        }
    });

    closeBtn.addEventListener("click", () => {
        panel.classList.remove("open");
    });

    // Handle Input Submission
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;

        input.value = "";
        
        if (reviewState.step === 1) {
            handleRatingInput(text);
        } else if (reviewState.step === 2) {
            handleCommentInput(text);
        } else {
            appendMessage("user", text);
            showTypingIndicator();
            
            setTimeout(() => {
                removeTypingIndicator();
                const reply = parseGeneralQuery(text);
                appendMessage("assistant", reply);
                
                if (!panel.classList.contains("open") && badge) {
                    badge.style.display = "block";
                }
            }, 800);
        }
    });

    // Render Suggestion Chips dynamically based on step
    function renderSuggestions() {
        const container = document.querySelector(".chat-suggestions");
        if (!container) return;
        
        if (reviewState.step === 0) {
            container.innerHTML = `
                <button type="button" class="chat-chip" id="chip-submit-review">✍️ Submit a Review</button>
                <button type="button" class="chat-chip" id="chip-view-reviews">📋 View All Reviews</button>
                <button type="button" class="chat-chip" id="chip-what-is-this">❓ What is this?</button>
            `;
            document.getElementById("chip-submit-review").addEventListener("click", () => handleChipClick("submit"));
            document.getElementById("chip-view-reviews").addEventListener("click", () => handleChipClick("view"));
            document.getElementById("chip-what-is-this").addEventListener("click", () => handleChipClick("what"));
        } else if (reviewState.step === 1) {
            container.innerHTML = `
                <button type="button" class="chat-chip" data-rating="1">⭐ 1</button>
                <button type="button" class="chat-chip" data-rating="2">⭐⭐ 2</button>
                <button type="button" class="chat-chip" data-rating="3">⭐⭐⭐ 3</button>
                <button type="button" class="chat-chip" data-rating="4">⭐⭐⭐⭐ 4</button>
                <button type="button" class="chat-chip" data-rating="5">⭐⭐⭐⭐⭐ 5</button>
                <button type="button" class="chat-chip" id="chip-cancel-review">❌ Cancel</button>
            `;
            container.querySelectorAll("button[data-rating]").forEach(btn => {
                btn.addEventListener("click", () => {
                    const r = btn.getAttribute("data-rating");
                    handleRatingInput(r);
                });
            });
            document.getElementById("chip-cancel-review").addEventListener("click", cancelReviewFlow);
        } else if (reviewState.step === 2) {
            container.innerHTML = `
                <button type="button" class="chat-chip" id="chip-cancel-review">❌ Cancel Review</button>
            `;
            document.getElementById("chip-cancel-review").addEventListener("click", cancelReviewFlow);
        }
    }

    // Handle Chip Actions
    function handleChipClick(action) {
        if (action === "submit") {
            startReviewFlow();
        } else if (action === "view") {
            appendMessage("user", "View All Reviews");
            showTypingIndicator();
            setTimeout(() => {
                removeTypingIndicator();
                const allReviews = fetchAllReviews();
                appendMessage("assistant", allReviews);
            }, 800);
        } else if (action === "what") {
            appendMessage("user", "What is this?");
            showTypingIndicator();
            setTimeout(() => {
                removeTypingIndicator();
                let info = `ℹ️ <strong>About Feedback Assistant</strong><br><br>`;
                info += `This assistant gathers ratings and reviews for **Resume Creator**.<br><br>`;
                info += `You can share your thoughts by clicking **"✍️ Submit a Review"** and completing a quick 2-step survey. All reviews are saved in your local workspace and can be viewed anytime!`;
                appendMessage("assistant", info);
            }, 600);
        }
    }

    // Survey States Engine
    function startReviewFlow() {
        reviewState.step = 1;
        reviewState.rating = null;
        reviewState.comment = null;
        renderSuggestions();
        
        appendMessage("assistant", "Excellent! Let's start the review.<br><br>On a scale of 1 to 5, how would you rate your overall experience with Resume Creator? (Select stars below)");
    }

    function cancelReviewFlow() {
        reviewState.step = 0;
        reviewState.rating = null;
        reviewState.comment = null;
        renderSuggestions();
        appendMessage("assistant", "Review cancelled. Let me know if you would like to submit feedback later!");
    }

    function handleRatingInput(val) {
        const ratingNum = parseInt(val, 10);
        if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
            appendMessage("assistant", "⚠️ Please select a rating from 1 to 5 stars using the quick chips below or type a number from 1 to 5.");
            return;
        }
        reviewState.rating = ratingNum;
        reviewState.step = 2;
        renderSuggestions();
        
        const starsText = "⭐".repeat(ratingNum) + "☆".repeat(5 - ratingNum);
        appendMessage("user", `${starsText} (${ratingNum}/5 Stars)`);
        showTypingIndicator();
        setTimeout(() => {
            removeTypingIndicator();
            appendMessage("assistant", `Thank you for the **${ratingNum}-star** rating! ❤️<br><br>Now, please type your review comment below (what did you like or how can we improve?):`);
        }, 700);
    }

    function handleCommentInput(comment) {
        reviewState.comment = comment;
        
        const userName = currentUser ? currentUser.name : "Guest User";
        const userEmail = currentUser ? currentUser.email : "guest@example.com";
        
        const newReview = {
            name: userName,
            email: userEmail,
            rating: reviewState.rating,
            comment: comment,
            date: new Date().toLocaleDateString()
        };
        
        const reviews = JSON.parse(localStorage.getItem("antigravity_user_reviews")) || [];
        reviews.push(newReview);
        localStorage.setItem("antigravity_user_reviews", JSON.stringify(reviews));
        
        appendMessage("user", comment);
        showTypingIndicator();
        
        setTimeout(() => {
            removeTypingIndicator();
            
            let stars = "⭐".repeat(newReview.rating) + "☆".repeat(5 - newReview.rating);
            let response = `✅ <strong>Feedback Saved Successfully!</strong><br><br>`;
            response += `Thank you for reviewing Resume Creator! Here is your saved review:<br><br>`;
            response += `• <strong>User:</strong> ${userName}<br>`;
            response += `• <strong>Rating:</strong> ${stars} (${newReview.rating}/5)<br>`;
            response += `• <strong>Review:</strong> <em>"${comment}"</em><br><br>`;
            response += `Your feedback helps us make the app better! Click **"📋 View All Reviews"** below to see other users' feedback.`;
            
            appendMessage("assistant", response);
            
            reviewState.step = 0;
            reviewState.rating = null;
            reviewState.comment = null;
            renderSuggestions();
        }, 1000);
    }

    function parseGeneralQuery(text) {
        const clean = text.toLowerCase();
        if (clean.includes("submit") || clean.includes("write") || clean.includes("add") || clean.includes("review") || clean.includes("feedback") || clean.includes("rate")) {
            setTimeout(startReviewFlow, 100);
            return `Starting review survey...`;
        }
        if (clean.includes("view") || clean.includes("show") || clean.includes("list") || clean.includes("all")) {
            return fetchAllReviews();
        }
        if (clean.includes("hi") || clean.includes("hello") || clean.includes("hey") || clean.includes("help")) {
            return `👋 Hello! I am your Feedback Assistant.<br><br>` + 
                   `• Click **"✍️ Submit a Review"** to write feedback.<br>` +
                   `• Click **"📋 View All Reviews"** to read other users' feedback.`;
        }
        return `🤖 I am a specialized Feedback Assistant.<br><br>` +
               `If you want to review the app, click **"✍️ Submit a Review"** or type "submit". To read reviews, click **"📋 View All Reviews"**.`;
    }

    function fetchAllReviews() {
        const reviews = JSON.parse(localStorage.getItem("antigravity_user_reviews")) || [];
        if (reviews.length === 0) {
            return `📋 <strong>User Reviews:</strong><br><br>No reviews have been submitted yet. Be the first to share your experience by clicking **"✍️ Submit a Review"**!`;
        }
        
        let reply = `📋 <strong>User Reviews (${reviews.length}):</strong><br><br>`;
        const displayReviews = reviews.slice(-5).reverse();
        displayReviews.forEach((rev) => {
            const stars = "⭐".repeat(rev.rating) + "☆".repeat(5 - rev.rating);
            reply += `<div style="border-bottom:1px dashed var(--app-panel-border); padding-bottom:0.5rem; margin-bottom:0.5rem;">`;
            reply += `<strong>${rev.name}</strong> <span style="font-size:0.7rem; color:var(--app-text-muted); float:right;">${rev.date}</span><br>`;
            reply += `<span style="color:#fbbf24;">${stars}</span> (${rev.rating}/5)<br>`;
            reply += `<span style="font-size:0.775rem;">"${rev.comment}"</span>`;
            reply += `</div>`;
        });
        
        if (reviews.length > 5) {
            reply += `<em style="font-size:0.7rem; color:var(--app-text-muted);">Showing the 5 most recent reviews.</em>`;
        }
        return reply;
    }

    // Helper: Scroll container
    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Helper: Append chat bubble
    function appendMessage(sender, text) {
        const msgDiv = document.createElement("div");
        msgDiv.className = `chat-message ${sender}`;
        msgDiv.innerHTML = `
            <div class="message-content">
                ${text}
            </div>
        `;
        messagesContainer.appendChild(msgDiv);
        scrollToBottom();
    }

    // Helper: Typing Indicators
    function showTypingIndicator() {
        const indDiv = document.createElement("div");
        indDiv.className = "typing-indicator-wrapper";
        indDiv.id = "chat-typing-indicator";
        indDiv.innerHTML = `
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        messagesContainer.appendChild(indDiv);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const ind = document.getElementById("chat-typing-indicator");
        if (ind) ind.remove();
    }

    // Initial Suggestions Load
    renderSuggestions();
}

// --- PWA Installation & Service Worker Registration ---
let deferredPrompt;
const installBtn = document.getElementById("btn-install-app");

// Register PWA Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(reg => console.log("Service Worker registered successfully.", reg.scope))
            .catch(err => console.log("Service Worker registration failed.", err));
    });
}

// Listen for the install prompt event
window.addEventListener("beforeinstallprompt", (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event so it can be triggered later.
    deferredPrompt = e;
    // Update UI notify the user they can install the PWA
    if (installBtn) {
        installBtn.style.display = "inline-flex";
    }
});

if (installBtn) {
    installBtn.addEventListener("click", () => {
        if (!deferredPrompt) return;
        // Show the install prompt
        deferredPrompt.prompt();
        // Wait for the user to respond to the prompt
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === "accepted") {
                console.log("User accepted the install prompt");
            } else {
                console.log("User dismissed the install prompt");
            }
            // Reset the deferred prompt variable
            deferredPrompt = null;
            // Hide the install button
            installBtn.style.display = "none";
        });
    });
}

// Hide install button when app is installed successfully
window.addEventListener("appinstalled", () => {
    console.log("PWA was installed successfully.");
    if (installBtn) {
        installBtn.style.display = "none";
    }
    deferredPrompt = null;
});
