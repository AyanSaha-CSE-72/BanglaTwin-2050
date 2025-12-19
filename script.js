// BanglaTwin 2050 - Interactive JavaScript

// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    
    // Initialize all features
    initNavigation();
    initAnimatedCounters();
    initDashboardCards();
    initInteractiveMap();
    initScenarioSimulator();
    initChatbot();
    initParticles();
    initScrollAnimations();
});

// Navigation
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    navToggle?.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle?.contains(e.target) && !mobileMenu?.contains(e.target)) {
            mobileMenu?.classList.remove('active');
        }
    });
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Animated Counters
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-value');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    // Intersection Observer for counters
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Dashboard Cards with Modal
function initDashboardCards() {
    const cards = document.querySelectorAll('.dashboard-card');
    const modal = document.getElementById('dataModal');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.getElementById('modalClose');
    
    const modalContent = {
        flood: {
            title: 'Flood & Rainfall Forecast 2050',
            icon: 'cloud-rain',
            data: `
                <h2>Detailed Flood Risk Analysis</h2>
                <div style="margin: 2rem 0;">
                    <h3>Key Findings:</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Rainfall Increase:</strong> +45% by 2050 compared to 2020 baseline
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Flood Frequency:</strong> Major floods expected every 2-3 years
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Affected Population:</strong> 18 million people in high-risk zones
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Economic Impact:</strong> $2.5 billion annual losses projected
                        </li>
                    </ul>
                    <h3 style="margin-top: 2rem;">Mitigation Strategies:</h3>
                    <p style="color: var(--text-secondary); line-height: 1.8;">
                        Enhanced early warning systems, improved drainage infrastructure, 
                        flood-resistant housing, and community-based disaster preparedness programs.
                    </p>
                </div>
            `
        },
        temperature: {
            title: 'Heatwave & Temperature Projection',
            icon: 'thermometer',
            data: `
                <h2>Temperature Rise Analysis</h2>
                <div style="margin: 2rem 0;">
                    <h3>Projected Changes:</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 1rem; background: rgba(255, 150, 50, 0.1); border-left: 3px solid #ff9632; margin-bottom: 1rem;">
                            <strong>Average Temperature:</strong> +2.5°C increase by 2050
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 150, 50, 0.1); border-left: 3px solid #ff9632; margin-bottom: 1rem;">
                            <strong>Heatwave Days:</strong> 60+ days above 40°C annually
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 150, 50, 0.1); border-left: 3px solid #ff9632; margin-bottom: 1rem;">
                            <strong>Urban Heat Islands:</strong> Dhaka +4°C higher than rural areas
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 150, 50, 0.1); border-left: 3px solid #ff9632; margin-bottom: 1rem;">
                            <strong>Health Impact:</strong> 25% increase in heat-related illnesses
                        </li>
                    </ul>
                </div>
            `
        },
        erosion: {
            title: 'River Erosion Hotspots',
            icon: 'waves',
            data: `
                <h2>River Erosion Critical Zones</h2>
                <div style="margin: 2rem 0;">
                    <h3>High-Risk Areas:</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Padma River:</strong> 45 critical erosion points identified
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Jamuna River:</strong> 38 high-risk zones mapped
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Meghna River:</strong> 44 erosion-prone areas detected
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Displacement Risk:</strong> 2.5 million people at risk
                        </li>
                    </ul>
                </div>
            `
        },
        air: {
            title: 'Air Quality Projection',
            icon: 'wind',
            data: `
                <h2>Air Quality Index Forecast</h2>
                <div style="margin: 2rem 0;">
                    <h3>AQI Predictions:</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Dhaka AQI 2050:</strong> 185 (Unhealthy)
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 150, 50, 0.1); border-left: 3px solid #ff9632; margin-bottom: 1rem;">
                            <strong>Chittagong AQI:</strong> 165 (Unhealthy for Sensitive Groups)
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 150, 50, 0.1); border-left: 3px solid #ff9632; margin-bottom: 1rem;">
                            <strong>PM2.5 Levels:</strong> 3x WHO recommended limits
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Health Impact:</strong> 40,000 premature deaths annually
                        </li>
                    </ul>
                </div>
            `
        },
        agriculture: {
            title: 'Agriculture Yield Simulation',
            icon: 'sprout',
            data: `
                <h2>Crop Production Forecast</h2>
                <div style="margin: 2rem 0;">
                    <h3>Yield Projections:</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 1rem; background: rgba(255, 150, 50, 0.1); border-left: 3px solid #ff9632; margin-bottom: 1rem;">
                            <strong>Rice Production:</strong> -18% decline due to heat stress
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Wheat Yield:</strong> -35% reduction from temperature rise
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 150, 50, 0.1); border-left: 3px solid #ff9632; margin-bottom: 1rem;">
                            <strong>Jute Production:</strong> -10% decrease from irregular rainfall
                        </li>
                        <li style="padding: 1rem; background: rgba(100, 255, 150, 0.1); border-left: 3px solid #64ff96; margin-bottom: 1rem;">
                            <strong>Adaptation Potential:</strong> Heat-resistant varieties can recover 60% of losses
                        </li>
                    </ul>
                </div>
            `
        },
        traffic: {
            title: 'Traffic Congestion 2030',
            icon: 'traffic-cone',
            data: `
                <h2>Urban Mobility Forecast</h2>
                <div style="margin: 2rem 0;">
                    <h3>Congestion Analysis:</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Dhaka Congestion:</strong> +92% increase by 2030
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 150, 50, 0.1); border-left: 3px solid #ff9632; margin-bottom: 1rem;">
                            <strong>Average Speed:</strong> 4.5 km/h during peak hours
                        </li>
                        <li style="padding: 1rem; background: rgba(255, 50, 50, 0.1); border-left: 3px solid #ff3232; margin-bottom: 1rem;">
                            <strong>Economic Loss:</strong> $3.8 billion annually from congestion
                        </li>
                        <li style="padding: 1rem; background: rgba(100, 255, 150, 0.1); border-left: 3px solid #64ff96; margin-bottom: 1rem;">
                            <strong>Metro Solution:</strong> 6 metro lines can reduce congestion by 40%
                        </li>
                    </ul>
                </div>
            `
        }
    };
    
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const modalType = card.getAttribute('data-modal');
            const content = modalContent[modalType];
            
            if (content) {
                modalBody.innerHTML = `
                    <div style="text-align: center; margin-bottom: 2rem;">
                        <div style="width: 80px; height: 80px; background: linear-gradient(135deg, var(--neon-cyan), var(--neon-blue)); 
                                    border-radius: 20px; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;">
                            <i data-lucide="${content.icon}" style="width: 40px; height: 40px; color: var(--bg-dark);"></i>
                        </div>
                        <h2 style="font-family: var(--font-display); font-size: 2rem; color: var(--neon-cyan);">${content.title}</h2>
                    </div>
                    ${content.data}
                `;
                modal.classList.add('active');
                lucide.createIcons();
            }
        });
    });
    
    modalClose?.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

// Interactive Map
function initInteractiveMap() {
    const regions = document.querySelectorAll('.region');
    const mapInfo = document.getElementById('mapInfo');
    
    regions.forEach(region => {
        region.addEventListener('mouseenter', (e) => {
            const district = e.target.getAttribute('data-district');
            const risk = e.target.getAttribute('data-risk');
            const population = e.target.getAttribute('data-population');
            const aqi = e.target.getAttribute('data-aqi');
            
            mapInfo.innerHTML = `
                <h3 style="color: var(--neon-cyan); margin-bottom: 1rem;">${district} District</h3>
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <div style="padding: 1rem; background: var(--bg-glass); border: 1px solid rgba(0, 245, 255, 0.2); border-radius: 10px;">
                        <strong>Climate Risk Score:</strong> ${risk}/100
                    </div>
                    <div style="padding: 1rem; background: var(--bg-glass); border: 1px solid rgba(0, 245, 255, 0.2); border-radius: 10px;">
                        <strong>Population 2050:</strong> ${population}
                    </div>
                    <div style="padding: 1rem; background: var(--bg-glass); border: 1px solid rgba(0, 245, 255, 0.2); border-radius: 10px;">
                        <strong>Air Quality Index:</strong> ${aqi}
                    </div>
                    <div style="padding: 1rem; background: var(--bg-glass); border: 1px solid rgba(0, 245, 255, 0.2); border-radius: 10px;">
                        <strong>Flood Probability:</strong> ${Math.floor(risk * 0.8)}%
                    </div>
                </div>
            `;
        });
        
        region.addEventListener('mouseleave', () => {
            mapInfo.innerHTML = `
                <h3>Hover over districts to see data</h3>
                <p>Interactive climate risk assessment for all regions</p>
            `;
        });
    });
}

// Scenario Simulator
function initScenarioSimulator() {
    const rainfallSlider = document.getElementById('rainfallSlider');
    const tempSlider = document.getElementById('tempSlider');
    const seaLevelSlider = document.getElementById('seaLevelSlider');
    const populationSlider = document.getElementById('populationSlider');
    
    const rainfallValue = document.getElementById('rainfallValue');
    const tempValue = document.getElementById('tempValue');
    const seaLevelValue = document.getElementById('seaLevelValue');
    const populationValue = document.getElementById('populationValue');
    
    const scoreNumber = document.getElementById('scoreNumber');
    const scoreCircle = document.getElementById('scoreCircle');
    const floodRisk = document.getElementById('floodRisk');
    const heatStress = document.getElementById('heatStress');
    const displacement = document.getElementById('displacement');
    const agriImpact = document.getElementById('agriImpact');
    
    function updateSimulation() {
        const rainfall = parseInt(rainfallSlider.value);
        const temp = parseInt(tempSlider.value);
        const seaLevel = parseInt(seaLevelSlider.value);
        const population = parseInt(populationSlider.value);
        
        // Update display values
        rainfallValue.textContent = `${rainfall}%`;
        tempValue.textContent = `${(temp / 10).toFixed(1)}°C`;
        seaLevelValue.textContent = `${seaLevel}cm`;
        populationValue.textContent = `${population}%`;
        
        // Calculate sustainability score (inverse of risk)
        const score = Math.max(0, 100 - Math.floor(
            (rainfall * 0.25) + (temp * 0.8) + (seaLevel * 0.3) + (population * 0.15)
        ));
        
        // Update score display
        scoreNumber.textContent = score;
        const circumference = 565;
        const offset = circumference - (score / 100) * circumference;
        scoreCircle.style.strokeDashoffset = offset;
        
        // Update impact assessments
        const totalRisk = rainfall + temp + seaLevel + population;
        
        if (totalRisk < 100) {
            floodRisk.textContent = 'Low';
            floodRisk.style.color = 'var(--neon-green)';
        } else if (totalRisk < 200) {
            floodRisk.textContent = 'Medium';
            floodRisk.style.color = 'var(--neon-orange)';
        } else {
            floodRisk.textContent = 'High';
            floodRisk.style.color = '#ff3232';
        }
        
        if (temp < 15) {
            heatStress.textContent = 'Low';
            heatStress.style.color = 'var(--neon-green)';
        } else if (temp < 30) {
            heatStress.textContent = 'Medium';
            heatStress.style.color = 'var(--neon-orange)';
        } else {
            heatStress.textContent = 'High';
            heatStress.style.color = '#ff3232';
        }
        
        if (seaLevel < 50) {
            displacement.textContent = 'Minimal';
            displacement.style.color = 'var(--neon-green)';
        } else if (seaLevel < 100) {
            displacement.textContent = 'Moderate';
            displacement.style.color = 'var(--neon-orange)';
        } else {
            displacement.textContent = 'Severe';
            displacement.style.color = '#ff3232';
        }
        
        if (totalRisk < 150) {
            agriImpact.textContent = 'Stable';
            agriImpact.style.color = 'var(--neon-green)';
        } else if (totalRisk < 250) {
            agriImpact.textContent = 'Declining';
            agriImpact.style.color = 'var(--neon-orange)';
        } else {
            agriImpact.textContent = 'Critical';
            agriImpact.style.color = '#ff3232';
        }
    }
    
    rainfallSlider?.addEventListener('input', updateSimulation);
    tempSlider?.addEventListener('input', updateSimulation);
    seaLevelSlider?.addEventListener('input', updateSimulation);
    populationSlider?.addEventListener('input', updateSimulation);
    
    // Initialize with default values
    updateSimulation();
}

// Chatbot
function initChatbot() {
    const chatbotTrigger = document.getElementById('chatbotTrigger');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatbotMessages = document.getElementById('chatbotMessages');
    
    chatbotTrigger?.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
    });
    
    chatbotClose?.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
    });
    
    const responses = {
        'climate': 'Bangladesh faces significant climate challenges including rising temperatures, increased flooding, and sea-level rise. Our AI models predict a 2.5°C temperature increase by 2050.',
        'flood': 'Flood risk is projected to increase by 45% by 2050. Major floods are expected every 2-3 years, affecting 18 million people in high-risk zones.',
        'agriculture': 'Agriculture will face challenges with rice production declining by 18% and wheat by 35%. However, heat-resistant crop varieties can recover 60% of these losses.',
        'traffic': 'Dhaka traffic congestion is expected to increase by 92% by 2030. The proposed 6 metro lines can reduce congestion by 40%.',
        'air': 'Air quality in Dhaka is projected to reach AQI 185 (Unhealthy) by 2050, with PM2.5 levels 3x higher than WHO recommendations.',
        'default': 'I can help you understand Bangladesh\'s future scenarios. Ask me about climate, floods, agriculture, traffic, or air quality!'
    };
    
    function addMessage(text, isBot = true) {
        const messageDiv = document.createElement('div');
        messageDiv.className = isBot ? 'bot-message' : 'user-message';
        messageDiv.innerHTML = isBot 
            ? `<i data-lucide="bot"></i><p>${text}</p>`
            : `<p>${text}</p>`;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        lucide.createIcons();
    }
    
    function handleMessage() {
        const message = chatInput.value.trim().toLowerCase();
        if (!message) return;
        
        addMessage(chatInput.value, false);
        chatInput.value = '';
        
        setTimeout(() => {
            let response = responses.default;
            for (const [key, value] of Object.entries(responses)) {
                if (message.includes(key)) {
                    response = value;
                    break;
                }
            }
            addMessage(response);
        }, 500);
    }
    
    chatSend?.addEventListener('click', handleMessage);
    chatInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleMessage();
    });
}

// Particles Animation
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = 'var(--neon-cyan)';
        particle.style.borderRadius = '50%';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.opacity = Math.random() * 0.5;
        particle.style.animation = `particleFloat ${5 + Math.random() * 10}s linear infinite`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particlesContainer.appendChild(particle);
    }
    
    // Add particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0% { transform: translate(0, 0); }
            25% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px); }
            50% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px); }
            75% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px); }
            100% { transform: translate(0, 0); }
        }
    `;
    document.head.appendChild(style);
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections and cards
    document.querySelectorAll('section, .dashboard-card, .agri-card, .econ-card, .about-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

// Expose scrollToSection globally
window.scrollToSection = scrollToSection;