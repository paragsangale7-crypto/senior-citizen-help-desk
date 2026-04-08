// Senior Citizens Digital Help Desk - JavaScript

// Language switching functionality
let currentLanguage = 'en';

function changeLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang;

    // Update all translatable elements
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
}

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const sideNav = document.querySelector('.side-nav');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        sideNav.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            sideNav.classList.remove('active');
        });
    });
});

// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Search functionality
const helpTopics = {
    'email': {
        title: 'Email Basics',
        content: `
            <h2>Email Basics Guide</h2>
            <div class="guide-content">
                <h3>Creating an Email Account</h3>
                <ol>
                    <li>Go to Gmail.com or Outlook.com</li>
                    <li>Click "Create account" or "Sign up"</li>
                    <li>Fill in your personal information</li>
                    <li>Choose a username and password</li>
                    <li>Verify your phone number</li>
                    <li>Accept the terms and conditions</li>
                </ol>
                
                <h3>Sending an Email</h3>
                <ol>
                    <li>Click "Compose" or "New Message"</li>
                    <li>Enter the recipient's email address</li>
                    <li>Add a subject line</li>
                    <li>Type your message</li>
                    <li>Click "Send"</li>
                </ol>
                
                <h3>Reading Emails</h3>
                <ol>
                    <li>Click on an email in your inbox</li>
                    <li>Read the message</li>
                    <li>Reply by clicking "Reply"</li>
                    <li>Forward by clicking "Forward"</li>
                </ol>
                
                <h3>Tips for Email Safety</h3>
                <ul>
                    <li>Never open emails from unknown senders</li>
                    <li>Don't click on suspicious links</li>
                    <li>Be careful with attachments</li>
                    <li>Use strong passwords</li>
                </ul>
            </div>
        `
    },
    'internet': {
        title: 'Internet Safety',
        content: `
            <h2>Internet Safety Guide</h2>
            <div class="guide-content">
                <h3>Safe Browsing Tips</h3>
                <ul>
                    <li>Only visit trusted websites</li>
                    <li>Look for "https://" in the address bar</li>
                    <li>Don't download files from unknown sources</li>
                    <li>Keep your browser updated</li>
                </ul>
                
                <h3>Protecting Your Personal Information</h3>
                <ul>
                    <li>Never share passwords</li>
                    <li>Be careful with social media posts</li>
                    <li>Don't enter personal info on suspicious sites</li>
                    <li>Use privacy settings</li>
                </ul>
                
                <h3>Recognizing Scams</h3>
                <ul>
                    <li>Be wary of "too good to be true" offers</li>
                    <li>Don't trust urgent requests for money</li>
                    <li>Verify requests from "family" or "friends"</li>
                    <li>When in doubt, ask someone you trust</li>
                </ul>
                
                <h3>Using Antivirus Software</h3>
                <ol>
                    <li>Install reputable antivirus software</li>
                    <li>Keep it updated</li>
                    <li>Run regular scans</li>
                    <li>Don't ignore security warnings</li>
                </ol>
            </div>
        `
    },
    'smartphone': {
        title: 'Smartphone Help',
        content: `
            <h2>Smartphone Basics Guide</h2>
            <div class="guide-content">
                <h3>Making Phone Calls</h3>
                <ol>
                    <li>Open the Phone app</li>
                    <li>Tap the keypad</li>
                    <li>Enter the phone number</li>
                    <li>Tap the green call button</li>
                </ol>
                
                <h3>Sending Text Messages</h3>
                <ol>
                    <li>Open the Messages app</li>
                    <li>Tap "New Message" or the + button</li>
                    <li>Enter the recipient's number</li>
                    <li>Type your message</li>
                    <li>Tap "Send"</li>
                </ol>
                
                <h3>Taking Photos</h3>
                <ol>
                    <li>Open the Camera app</li>
                    <li>Point the camera at your subject</li>
                    <li>Tap the shutter button to take a photo</li>
                    <li>View photos in the Photos app</li>
                </ol>
                
                <h3>Downloading Apps</h3>
                <ol>
                    <li>Open the App Store (iPhone) or Google Play (Android)</li>
                    <li>Search for the app you want</li>
                    <li>Tap "Install" or "Get"</li>
                    <li>Wait for the download to complete</li>
                </ol>
                
                <h3>Adjusting Settings</h3>
                <ul>
                    <li>Increase text size in Display settings</li>
                    <li>Turn on Wi-Fi in Network settings</li>
                    <li>Adjust volume in Sound settings</li>
                    <li>Set up notifications in Notification settings</li>
                </ul>
            </div>
        `
    },
    'social-media': {
        title: 'Social Media',
        content: `
            <h2>Social Media Guide</h2>
            <div class="guide-content">
                <h3>Facebook Basics</h3>
                <ol>
                    <li>Create an account at facebook.com</li>
                    <li>Add your personal information</li>
                    <li>Find friends by searching their names</li>
                    <li>Post updates and photos</li>
                    <li>Like and comment on posts</li>
                </ol>
                
                <h3>Privacy Settings</h3>
                <ul>
                    <li>Control who can see your posts</li>
                    <li>Limit who can find you in searches</li>
                    <li>Control who can send you friend requests</li>
                    <li>Review and adjust privacy settings regularly</li>
                </ul>
                
                <h3>Staying Safe on Social Media</h3>
                <ul>
                    <li>Don't share personal information publicly</li>
                    <li>Be careful about what you post</li>
                    <li>Don't accept friend requests from strangers</li>
                    <li>Report suspicious or inappropriate content</li>
                </ul>
                
                <h3>Video Calling</h3>
                <ol>
                    <li>Use Facebook Messenger or WhatsApp</li>
                    <li>Find the person you want to call</li>
                    <li>Tap the video call button</li>
                    <li>Make sure your camera and microphone are on</li>
                </ol>
            </div>
        `
    },
    'online-shopping': {
        title: 'Online Shopping',
        content: `
            <h2>Online Shopping Safety Guide</h2>
            <div class="guide-content">
                <h3>Safe Shopping Websites</h3>
                <ul>
                    <li>Amazon.com - Large selection, good customer service</li>
                    <li>Walmart.com - Everyday items at good prices</li>
                    <li>Target.com - Quality products and good deals</li>
                    <li>Always look for secure payment options</li>
                </ul>
                
                <h3>How to Shop Online</h3>
                <ol>
                    <li>Search for the item you want</li>
                    <li>Compare prices and reviews</li>
                    <li>Add items to your cart</li>
                    <li>Proceed to checkout</li>
                    <li>Enter shipping and payment information</li>
                    <li>Review your order before submitting</li>
                </ol>
                
                <h3>Payment Safety</h3>
                <ul>
                    <li>Use credit cards instead of debit cards</li>
                    <li>Look for "https://" in the address bar</li>
                    <li>Never enter payment info on public Wi-Fi</li>
                    <li>Check your statements regularly</li>
                </ul>
                
                <h3>Red Flags to Avoid</h3>
                <ul>
                    <li>Prices that seem too good to be true</li>
                    <li>Websites asking for unusual payment methods</li>
                    <li>Poor website design or spelling errors</li>
                    <li>No contact information or customer service</li>
                </ul>
            </div>
        `
    },
    'video-calls': {
        title: 'Video Calls',
        content: `
            <h2>Video Calling Guide</h2>
            <div class="guide-content">
                <h3>Popular Video Calling Apps</h3>
                <ul>
                    <li>Zoom - Great for group calls</li>
                    <li>Skype - Good for international calls</li>
                    <li>FaceTime - iPhone users only</li>
                    <li>WhatsApp - Simple and easy to use</li>
                </ul>
                
                <h3>Making a Video Call</h3>
                <ol>
                    <li>Download and install the app</li>
                    <li>Create an account</li>
                    <li>Add contacts by phone number or email</li>
                    <li>Find the person you want to call</li>
                    <li>Tap the video call button</li>
                </ol>
                
                <h3>Joining a Video Call</h3>
                <ol>
                    <li>Click the link you received</li>
                    <li>Allow camera and microphone access</li>
                    <li>Enter your name if prompted</li>
                    <li>Wait to be admitted to the call</li>
                </ol>
                
                <h3>Video Call Tips</h3>
                <ul>
                    <li>Make sure you have good lighting</li>
                    <li>Position your camera at eye level</li>
                    <li>Speak clearly and not too fast</li>
                    <li>Mute your microphone when not speaking</li>
                    <li>Test your camera and microphone before the call</li>
                </ul>
            </div>
        `
    },
    'banking': {
        title: 'Online Banking',
        content: `
            <h2>Interactive Banking Assistant</h2>
            <div class="guide-content">
                <div class="banking-process-selector">
                    <h3>What would you like to do?</h3>
                    <div class="process-buttons">
                        <button class="process-btn" onclick="startBankingProcess('check-account')">
                            <i class="fas fa-eye"></i> Check My Account
                        </button>
                        <button class="process-btn" onclick="startBankingProcess('transfer-money')">
                            <i class="fas fa-exchange-alt"></i> Transfer Money
                        </button>
                        <button class="process-btn" onclick="startBankingProcess('pay-bills')">
                            <i class="fas fa-file-invoice-dollar"></i> Pay Bills
                        </button>
                        <button class="process-btn" onclick="startBankingProcess('setup-alerts')">
                            <i class="fas fa-bell"></i> Set Up Alerts
                        </button>
                        <button class="process-btn" onclick="startBankingProcess('security-check')">
                            <i class="fas fa-shield-alt"></i> Security Check
                        </button>
                        <button class="process-btn" onclick="startBankingProcess('mobile-app')">
                            <i class="fas fa-mobile-alt"></i> Mobile Banking App
                        </button>
                    </div>
                </div>
                
                <div id="banking-process-container" class="banking-process-container" style="display: none;">
                    <div class="process-header">
                        <h3 id="process-title"></h3>
                        <div class="progress-bar">
                            <div class="progress-fill" id="progress-fill"></div>
                        </div>
                        <p id="step-counter">Step 1 of 6</p>
                    </div>
                    
                    <div id="process-steps" class="process-steps"></div>
                    
                    <div class="process-navigation">
                        <button id="prev-btn" class="nav-btn" onclick="previousStep()" style="display: none;">
                            <i class="fas fa-arrow-left"></i> Previous
                        </button>
                        <button id="next-btn" class="nav-btn" onclick="nextStep()">
                            Next <i class="fas fa-arrow-right"></i>
                        </button>
                        <button id="complete-btn" class="nav-btn complete-btn" onclick="completeProcess()" style="display: none;">
                            <i class="fas fa-check"></i> Complete
                        </button>
                    </div>
                </div>
                
                <div class="banking-tips">
                    <h3>Important Banking Safety Tips</h3>
                    <div class="tips-grid">
                        <div class="tip-card">
                            <i class="fas fa-lock"></i>
                            <h4>Strong Passwords</h4>
                            <p>Use a mix of letters, numbers, and symbols</p>
                        </div>
                        <div class="tip-card">
                            <i class="fas fa-globe"></i>
                            <h4>Check URLs</h4>
                            <p>Always verify you're on your bank's official website</p>
                        </div>
                        <div class="tip-card">
                            <i class="fas fa-sign-out-alt"></i>
                            <h4>Log Out</h4>
                            <p>Always log out when you're finished</p>
                        </div>
                        <div class="tip-card">
                            <i class="fas fa-eye"></i>
                            <h4>Monitor Accounts</h4>
                            <p>Check your accounts regularly for suspicious activity</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    }
};

function searchHelp() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase().trim();
    const searchResults = document.getElementById('searchResults');

    if (!searchTerm) {
        searchResults.innerHTML = '';
        return;
    }

    const results = [];

    // Search through help topics
    Object.keys(helpTopics).forEach(key => {
        const topic = helpTopics[key];
        if (topic.title.toLowerCase().includes(searchTerm) ||
            topic.content.toLowerCase().includes(searchTerm)) {
            results.push({
                title: topic.title,
                content: topic.content.substring(0, 200) + '...',
                key: key
            });
        }
    });

    // Display results
    if (results.length > 0) {
        searchResults.innerHTML = results.map(result => `
            <div class="search-result-item" onclick="showTopicDetails('${result.key}')">
                <h4>${result.title}</h4>
                <p>${result.content}</p>
            </div>
        `).join('');
    } else {
        searchResults.innerHTML = `
            <div class="search-result-item">
                <h4>No results found</h4>
                <p>Try searching for: email, internet, smartphone, social media, shopping, video calls, or banking</p>
            </div>
        `;
    }
}

// Show topic details in modal
function showTopicDetails(topicKey) {
    const modal = document.getElementById('topicModal');
    const modalContent = document.getElementById('modalContent');

    if (helpTopics[topicKey]) {
        modalContent.innerHTML = helpTopics[topicKey].content;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('topicModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('topicModal');
    if (event.target === modal) {
        closeModal();
    }
}

// FAQ functionality
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');

    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Contact form validation and submission
function submitForm(event) {
    event.preventDefault();

    const form = document.getElementById('contactForm');
    const formData = new FormData(form);

    // Basic validation
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Simulate form submission
    alert('Thank you for your message! We will get back to you within 24 hours.');
    form.reset();
}

// Resource links functionality
function openResource(type) {
    const resourceLinks = {
        'guides': 'https://www.aarp.org/home-family/personal-technology/',
        'videos': 'https://www.youtube.com/results?search_query=senior+citizens+technology+tutorial',
        'pdfs': 'https://www.fcc.gov/consumers/guides/broadband-speed-guide',
        'phone': 'tel:1-800-SENIOR-HELP'
    };

    if (type === 'phone') {
        window.location.href = resourceLinks[type];
    } else {
        window.open(resourceLinks[type], '_blank');
    }
}

// Keyboard navigation support
document.addEventListener('keydown', function(event) {
    // ESC key closes modal
    if (event.key === 'Escape') {
        closeModal();
    }

    // Enter key triggers search
    if (event.key === 'Enter' && event.target.id === 'searchInput') {
        searchHelp();
    }
});

// Accessibility: Focus management
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

// Apply focus trap to modal when it opens
const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
            const modal = document.getElementById('topicModal');
            if (modal.style.display === 'block') {
                trapFocus(modal);
                // Focus first focusable element
                const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
                if (firstFocusable) {
                    firstFocusable.focus();
                }
            }
        }
    });
});

observer.observe(document.getElementById('topicModal'), {
    attributes: true,
    attributeFilter: ['style']
});

// High contrast mode detection
if (window.matchMedia && window.matchMedia('(prefers-contrast: high)').matches) {
    document.body.classList.add('high-contrast');
}

// Reduced motion detection
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('reduced-motion');
}

// Font size adjustment for better accessibility
function adjustFontSize(size) {
    document.documentElement.style.fontSize = size + 'px';
}

// Add font size controls (optional feature)
function addFontSizeControls() {
    const controls = document.createElement('div');
    controls.className = 'font-size-controls';
    controls.innerHTML = `
        <button onclick="adjustFontSize(16)" title="Small text">A</button>
        <button onclick="adjustFontSize(18)" title="Normal text">A</button>
        <button onclick="adjustFontSize(20)" title="Large text">A</button>
    `;
    controls.style.cssText = `
        position: fixed;
        top: 50%;
        right: 20px;
        transform: translateY(-50%);
        background: #667eea;
        padding: 10px;
        border-radius: 5px;
        z-index: 1000;
    `;
    document.body.appendChild(controls);
}

// Initialize font size controls
addFontSizeControls();

// Auto-save form data to localStorage
function autoSaveForm() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        // Load saved data
        const savedValue = localStorage.getItem(`form_${input.name}`);
        if (savedValue) {
            input.value = savedValue;
        }

        // Save data on change
        input.addEventListener('input', function() {
            localStorage.setItem(`form_${input.name}`, input.value);
        });
    });
}

// Clear saved form data after successful submission
function clearSavedFormData() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        localStorage.removeItem(`form_${input.name}`);
    });
}

// Initialize auto-save
document.addEventListener('DOMContentLoaded', function() {
    autoSaveForm();
});

// Update form submission to clear saved data
const originalSubmitForm = submitForm;
submitForm = function(event) {
    originalSubmitForm(event);
    clearSavedFormData();
};

// Add loading states for better UX
function showLoading(element) {
    element.style.opacity = '0.6';
    element.style.pointerEvents = 'none';
}

function hideLoading(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

// Enhanced search with debouncing
let searchTimeout;

function debouncedSearch() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(searchHelp, 300);
}

// Add event listener for real-time search
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debouncedSearch);
    }
});

// Print-friendly styles
function printPage() {
    window.print();
}

// Add print button
document.addEventListener('DOMContentLoaded', function() {
    const printButton = document.createElement('button');
    printButton.innerHTML = '<i class="fas fa-print"></i> Print Page';
    printButton.className = 'btn btn-outline';
    printButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 1000;
    `;
    printButton.onclick = printPage;
    document.body.appendChild(printButton);
});

// Banking Process Variables
let currentProcess = null;
let currentStep = 0;
let processSteps = {};

// Banking Process Definitions
const bankingProcesses = {
    'check-account': {
        title: 'Check My Account',
        steps: [{
                title: 'Open Your Bank\'s Website',
                content: `
                    <div class="step-content">
                        <h4>Step 1: Go to your bank's official website</h4>
                        <div class="step-instructions">
                            <p>Type your bank's website address in your browser's address bar.</p>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                • Chase.com<br>
                                • BankofAmerica.com<br>
                                • WellsFargo.com
                            </div>
                            <div class="warning-box">
                                <i class="fas fa-exclamation-triangle"></i>
                                <strong>Safety Check:</strong> Make sure the website address starts with "https://" and shows a lock icon.
                            </div>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn" onclick="markStepComplete()">
                                <i class="fas fa-check"></i> I'm on my bank's website
                            </button>
                        </div>
                    </div>
                `
            },
            {
                title: 'Find the Login Button',
                content: `
                    <div class="step-content">
                        <h4>Step 2: Look for the login or sign-in button</h4>
                        <div class="step-instructions">
                            <p>On your bank's homepage, look for buttons that say:</p>
                            <div class="button-examples">
                                <button class="example-btn">Sign In</button>
                                <button class="example-btn">Login</button>
                                <button class="example-btn">Online Banking</button>
                            </div>
                            <p>These buttons are usually in the top-right corner of the page.</p>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn" onclick="markStepComplete()">
                                <i class="fas fa-check"></i> I found the login button
                            </button>
                        </div>
                    </div>
                `
            },
            {
                title: 'Enter Your Login Information',
                content: `
                    <div class="step-content">
                        <h4>Step 3: Enter your username and password</h4>
                        <div class="step-instructions">
                            <p>Click the login button and you'll see a form asking for:</p>
                            <div class="form-example">
                                <div class="form-field">
                                    <label>Username or Customer ID:</label>
                                    <input type="text" placeholder="Enter your username" disabled>
                                </div>
                                <div class="form-field">
                                    <label>Password:</label>
                                    <input type="password" placeholder="Enter your password" disabled>
                                </div>
                            </div>
                            <div class="tip-box">
                                <i class="fas fa-lightbulb"></i>
                                <strong>Tip:</strong> If you forgot your password, look for a "Forgot Password" link.
                            </div>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn" onclick="markStepComplete()">
                                <i class="fas fa-check"></i> I entered my login information
                            </button>
                        </div>
                    </div>
                `
            },
            {
                title: 'Complete Security Verification',
                content: `
                    <div class="step-content">
                        <h4>Step 4: Complete any security checks</h4>
                        <div class="step-instructions">
                            <p>Your bank may ask you to verify your identity by:</p>
                            <ul class="verification-list">
                                <li><i class="fas fa-mobile-alt"></i> Entering a code sent to your phone</li>
                                <li><i class="fas fa-envelope"></i> Answering security questions</li>
                                <li><i class="fas fa-fingerprint"></i> Using biometric verification</li>
                            </ul>
                            <div class="warning-box">
                                <i class="fas fa-shield-alt"></i>
                                <strong>This is normal:</strong> Banks use these checks to keep your account safe.
                            </div>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn" onclick="markStepComplete()">
                                <i class="fas fa-check"></i> I completed the security check
                            </button>
                        </div>
                    </div>
                `
            },
            {
                title: 'View Your Account',
                content: `
                    <div class="step-content">
                        <h4>Step 5: Check your account information</h4>
                        <div class="step-instructions">
                            <p>Once logged in, you can see:</p>
                            <div class="account-info">
                                <div class="info-item">
                                    <i class="fas fa-dollar-sign"></i>
                                    <span>Your account balance</span>
                                </div>
                                <div class="info-item">
                                    <i class="fas fa-list"></i>
                                    <span>Recent transactions</span>
                                </div>
                                <div class="info-item">
                                    <i class="fas fa-download"></i>
                                    <span>Download statements</span>
                                </div>
                            </div>
                            <div class="tip-box">
                                <i class="fas fa-eye"></i>
                                <strong>Remember:</strong> Always log out when you're finished for security.
                            </div>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn" onclick="markStepComplete()">
                                <i class="fas fa-check"></i> I can see my account information
                            </button>
                        </div>
                    </div>
                `
            },
            {
                title: 'Log Out Securely',
                content: `
                    <div class="step-content">
                        <h4>Step 6: Log out when finished</h4>
                        <div class="step-instructions">
                            <p>Always log out of your banking account when you're done:</p>
                            <div class="logout-steps">
                                <div class="logout-step">
                                    <span class="step-number">1</span>
                                    <span>Look for "Log Out" or "Sign Out" button</span>
                                </div>
                                <div class="logout-step">
                                    <span class="step-number">2</span>
                                    <span>Click the button to log out</span>
                                </div>
                                <div class="logout-step">
                                    <span class="step-number">3</span>
                                    <span>Close your browser window</span>
                                </div>
                            </div>
                            <div class="success-box">
                                <i class="fas fa-check-circle"></i>
                                <strong>Great job!</strong> You've successfully checked your account safely.
                            </div>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn complete-action" onclick="completeProcess()">
                                <i class="fas fa-trophy"></i> I'm all done!
                            </button>
                        </div>
                    </div>
                `
            }
        ]
    },
    'transfer-money': {
        title: 'Transfer Money',
        steps: [{
                title: 'Log Into Online Banking',
                content: `
                    <div class="step-content">
                        <h4>Step 1: Access your online banking</h4>
                        <div class="step-instructions">
                            <p>First, log into your online banking account using the steps from "Check My Account".</p>
                            <div class="tip-box">
                                <i class="fas fa-info-circle"></i>
                                <strong>Note:</strong> You must be logged in to transfer money.
                            </div>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn" onclick="markStepComplete()">
                                <i class="fas fa-check"></i> I'm logged into my account
                            </button>
                        </div>
                    </div>
                `
            },
            {
                title: 'Find Transfer Options',
                content: `
                    <div class="step-content">
                        <h4>Step 2: Look for transfer options</h4>
                        <div class="step-instructions">
                            <p>Once logged in, look for buttons or links that say:</p>
                            <div class="button-examples">
                                <button class="example-btn">Transfer</button>
                                <button class="example-btn">Send Money</button>
                                <button class="example-btn">Move Money</button>
                            </div>
                            <p>These are usually found in the main menu or dashboard.</p>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn" onclick="markStepComplete()">
                                <i class="fas fa-check"></i> I found the transfer option
                            </button>
                        </div>
                    </div>
                `
            },
            {
                title: 'Select Transfer Type',
                content: `
                    <div class="step-content">
                        <h4>Step 3: Choose what type of transfer</h4>
                        <div class="step-instructions">
                            <p>You'll see different transfer options:</p>
                            <div class="transfer-types">
                                <div class="transfer-type">
                                    <i class="fas fa-exchange-alt"></i>
                                    <strong>Between My Accounts</strong><br>
                                    <small>Move money between your own accounts</small>
                                </div>
                                <div class="transfer-type">
                                    <i class="fas fa-user-friends"></i>
                                    <strong>To Another Person</strong><br>
                                    <small>Send money to family or friends</small>
                                </div>
                                <div class="transfer-type">
                                    <i class="fas fa-university"></i>
                                    <strong>To Another Bank</strong><br>
                                    <small>Transfer to accounts at other banks</small>
                                </div>
                            </div>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn" onclick="markStepComplete()">
                                <i class="fas fa-check"></i> I selected my transfer type
                            </button>
                        </div>
                    </div>
                `
            },
            {
                title: 'Enter Transfer Details',
                content: `
                    <div class="step-content">
                        <h4>Step 4: Fill in the transfer information</h4>
                        <div class="step-instructions">
                            <p>You'll need to provide:</p>
                            <div class="form-example">
                                <div class="form-field">
                                    <label>From Account:</label>
                                    <select disabled>
                                        <option>Select your account</option>
                                    </select>
                                </div>
                                <div class="form-field">
                                    <label>To Account:</label>
                                    <input type="text" placeholder="Enter account number" disabled>
                                </div>
                                <div class="form-field">
                                    <label>Amount:</label>
                                    <input type="number" placeholder="Enter amount" disabled>
                                </div>
                                <div class="form-field">
                                    <label>Memo (optional):</label>
                                    <input type="text" placeholder="Add a note" disabled>
                                </div>
                            </div>
                            <div class="warning-box">
                                <i class="fas fa-exclamation-triangle"></i>
                                <strong>Double-check:</strong> Make sure all account numbers and amounts are correct.
                            </div>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn" onclick="markStepComplete()">
                                <i class="fas fa-check"></i> I entered all the details
                            </button>
                        </div>
                    </div>
                `
            },
            {
                title: 'Review Transfer Details',
                content: `
                    <div class="step-content">
                        <h4>Step 5: Review your transfer</h4>
                        <div class="step-instructions">
                            <p>Before confirming, carefully review:</p>
                            <div class="review-checklist">
                                <div class="checklist-item">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Correct account numbers</span>
                                </div>
                                <div class="checklist-item">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Correct amount</span>
                                </div>
                                <div class="checklist-item">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Correct recipient name</span>
                                </div>
                                <div class="checklist-item">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Sufficient funds available</span>
                                </div>
                            </div>
                            <div class="tip-box">
                                <i class="fas fa-lightbulb"></i>
                                <strong>Tip:</strong> Some transfers may take 1-3 business days to complete.
                            </div>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn" onclick="markStepComplete()">
                                <i class="fas fa-check"></i> Everything looks correct
                            </button>
                        </div>
                    </div>
                `
            },
            {
                title: 'Confirm Transfer',
                content: `
                    <div class="step-content">
                        <h4>Step 6: Confirm and complete the transfer</h4>
                        <div class="step-instructions">
                            <p>Final steps to complete your transfer:</p>
                            <div class="confirmation-steps">
                                <div class="confirm-step">
                                    <span class="step-number">1</span>
                                    <span>Click "Confirm Transfer" or "Submit"</span>
                                </div>
                                <div class="confirm-step">
                                    <span class="step-number">2</span>
                                    <span>Wait for confirmation message</span>
                                </div>
                                <div class="confirm-step">
                                    <span class="step-number">3</span>
                                    <span>Save or print confirmation number</span>
                                </div>
                            </div>
                            <div class="success-box">
                                <i class="fas fa-check-circle"></i>
                                <strong>Transfer Complete!</strong> Your money has been transferred successfully.
                            </div>
                        </div>
                        <div class="step-actions">
                            <button class="action-btn complete-action" onclick="completeProcess()">
                                <i class="fas fa-trophy"></i> Transfer completed!
                            </button>
                        </div>
                    </div>
                `
            }
        ]
    }
};

// Banking Process Functions
function startBankingProcess(processType) {
    currentProcess = processType;
    currentStep = 0;
    processSteps = bankingProcesses[processType];

    // Show the process container
    document.getElementById('banking-process-container').style.display = 'block';

    // Update process title
    document.getElementById('process-title').textContent = processSteps.title;

    // Show first step
    showCurrentStep();
}

function showCurrentStep() {
    const step = processSteps.steps[currentStep];
    const stepsContainer = document.getElementById('process-steps');

    // Update step content
    stepsContainer.innerHTML = step.content;

    // Update progress bar
    const progress = ((currentStep + 1) / processSteps.steps.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';

    // Update step counter
    document.getElementById('step-counter').textContent = `Step ${currentStep + 1} of ${processSteps.steps.length}`;

    // Update navigation buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const completeBtn = document.getElementById('complete-btn');

    prevBtn.style.display = currentStep > 0 ? 'block' : 'none';

    if (currentStep === processSteps.steps.length - 1) {
        nextBtn.style.display = 'none';
        completeBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        completeBtn.style.display = 'none';
    }
}

function nextStep() {
    if (currentStep < processSteps.steps.length - 1) {
        currentStep++;
        showCurrentStep();
    }
}

function previousStep() {
    if (currentStep > 0) {
        currentStep--;
        showCurrentStep();
    }
}

function markStepComplete() {
    // Add visual feedback
    const actionBtn = event.target;
    actionBtn.innerHTML = '<i class="fas fa-check"></i> ✓ Completed';
    actionBtn.style.backgroundColor = '#27ae60';
    actionBtn.style.color = 'white';

    // Auto-advance after a short delay
    setTimeout(() => {
        nextStep();
    }, 1000);
}

function completeProcess() {
    // Show completion message
    const stepsContainer = document.getElementById('process-steps');
    stepsContainer.innerHTML = `
        <div class="completion-message">
            <div class="completion-icon">
                <i class="fas fa-trophy"></i>
            </div>
            <h3>Congratulations!</h3>
            <p>You've successfully completed the ${processSteps.title} process.</p>
            <div class="completion-actions">
                <button class="action-btn" onclick="startNewProcess()">
                    <i class="fas fa-redo"></i> Try Another Process
                </button>
                <button class="action-btn" onclick="closeBankingProcess()">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        </div>
    `;

    // Hide navigation buttons
    document.getElementById('prev-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('complete-btn').style.display = 'none';
}

function startNewProcess() {
    // Reset and hide the process container
    document.getElementById('banking-process-container').style.display = 'none';
    currentProcess = null;
    currentStep = 0;
}

function closeBankingProcess() {
    // Hide the process container
    document.getElementById('banking-process-container').style.display = 'none';
    currentProcess = null;
    currentStep = 0;
}

// Add print styles
const printStyles = document.createElement('style');
printStyles.textContent = `
    @media print {
        .header, .footer, .hamburger, .font-size-controls, button[onclick="printPage()"] {
            display: none !important;
        }
        body {
            font-size: 12pt !important;
            line-height: 1.4 !important;
        }
        .container {
            max-width: none !important;
            padding: 0 !important;
        }
        .topic-card, .resource-card {
            break-inside: avoid;
            margin-bottom: 1rem !important;
        }
    }
`;
document.head.appendChild(printStyles);

// --- Voice Assistance (SpeechSynthesis & SpeechRecognition) ---
// Speak a given text using SpeechSynthesis
function speak(text, lang = currentLanguage) {
    if (!('speechSynthesis' in window)) return;
    try {
        const utter = new SpeechSynthesisUtterance(text);
        // Try to pick a voice that matches the language
        const voices = window.speechSynthesis.getVoices();
        if (voices && voices.length) {
            const match = voices.find(v => v.lang && v.lang.startsWith(lang));
            if (match) utter.voice = match;
        }
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
    } catch (e) {
        console.warn('SpeechSynthesis error', e);
    }
}

// Add click-to-speak behaviour to elements with class 'speak-btn' or data-speak attribute
document.addEventListener('click', function(e) {
    const btn = e.target.closest('.speak-btn, [data-speak]');
    if (!btn) return;
    e.preventDefault();
    const text = btn.getAttribute('data-speak') || btn.textContent || btn.getAttribute('aria-label');
    if (text) speak(text.trim());
});

// Chat read-aloud helper: read incoming message
function appendChatMessage(container, messageText, from = 'other') {
    const msg = document.createElement('div');
    msg.className = 'chat-message ' + (from === 'me' ? 'me' : 'other');
    msg.textContent = messageText;
    container.appendChild(msg);
    // scroll
    container.scrollTop = container.scrollHeight;
    // read aloud incoming messages (from others)
    if (from !== 'me') speak(messageText);
}

// Initialize basic chat + speech recognition for any dashboard chat-box present
document.addEventListener('DOMContentLoaded', function() {
    // set up any .chat-box on page
    document.querySelectorAll('.chat-box').forEach(box => {
        const list = box.querySelector('.chat-list');
        const input = box.querySelector('.chat-input');
        const sendBtn = box.querySelector('.chat-send');
        const micBtn = box.querySelector('.mic-btn');

        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                const txt = input.value.trim();
                if (!txt) return;
                appendChatMessage(list, txt, 'me');
                input.value = '';
                // Simulate an automated reply after a short delay
                setTimeout(() => {
                    const reply = 'Auto-reply: Your message has been received.';
                    appendChatMessage(list, reply, 'other');
                }, 800);
            });
        }

        // SpeechRecognition (may not be available in all browsers)
        let recognition = null;
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognition = new Rec();
            recognition.lang = currentLanguage === 'mr' ? 'mr-IN' : 'en-US';
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                input.value = transcript;
                // auto-send after recognition
                sendBtn && sendBtn.click();
            };

            recognition.onerror = (ev) => {
                console.warn('SpeechRecognition error', ev);
            };
        }

        if (micBtn) {
            micBtn.addEventListener('click', () => {
                if (!recognition) {
                    alert('Speech recognition not supported in this browser.');
                    return;
                }
                try {
                    recognition.lang = currentLanguage === 'mr' ? 'mr-IN' : 'en-US';
                    recognition.start();
                    micBtn.classList.add('listening');
                    recognition.onend = () => micBtn.classList.remove('listening');
                } catch (e) {
                    console.warn('Recognition start failed', e);
                }
            });
        }
    });
});

// Utility: read main dashboard content when a button with id 'readBtn' is clicked
document.addEventListener('DOMContentLoaded', function() {
    const readBtn = document.getElementById('readBtn');
    if (readBtn) {
        readBtn.addEventListener('click', () => {
            // choose a sensible text to read: header + first paragraph
            const main = document.querySelector('.welcome-section');
            if (!main) return;
            const headings = Array.from(main.querySelectorAll('h1, h2'))
                .map(n => n.textContent.trim()).join('. ');
            const paras = Array.from(main.querySelectorAll('p'))
                .map(n => n.textContent.trim()).join('. ');
            const text = headings + '. ' + paras;
            speak(text);
        });
    }
});