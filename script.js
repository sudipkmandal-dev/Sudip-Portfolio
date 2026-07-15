// script.js

    // Mobile Menu Toggle
    function toggleMenu() {
      const mobileMenu = document.getElementById('mobileMenu');
      mobileMenu.classList.toggle('active');
    }

    // Active nav link on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 100) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
          link.classList.add('active');
        }
      });
    });


    //form submission
  
    async function handleSubmit(event) {
    event.preventDefault();

    const submitBtn = document.querySelector(".form-submit");

    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    try {

        const response = await fetch(
            "https://script.google.com/macros/s/AKfycbz5pCadQrvIj87IQhB3LBKdUziUH8TTdeOncoYn6Ir6PkZIFEf0PL1kyP5xYQM0hO2C/exec",
            {
                method: "POST",
                body: JSON.stringify(formData)
            }
        );

        const result = await response.json();

       if (result.result === "success") {

    document.getElementById("successPopup").classList.add("show");

    document.querySelector(".contact-form").reset();
}

    } catch (error) {

        alert("❌ Failed to Send Message");

        console.error(error);
    }

    submitBtn.innerText = "Send Message →";
    submitBtn.disabled = false;
}


function closePopup() {
    document.getElementById("successPopup").classList.remove("show");
}


    // Animate stats on scroll
    const stats = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateStats() {
      if (animated) return;
      
      const heroSection = document.querySelector('.hero');
      const heroBottom = heroSection.getBoundingClientRect().bottom;
      
      if (heroBottom > 0 && heroBottom < window.innerHeight + 200) {
        animated = true;
        stats.forEach(stat => {
          const target = parseInt(stat.textContent);
          let count = 0;
          const increment = target / 50;
          
          const updateCount = () => {
            if (count < target) {
              count += increment;
              stat.innerHTML = Math.ceil(count) + '<span>+</span>';
              requestAnimationFrame(updateCount);
            } else {
              stat.innerHTML = target + '<span>+</span>';
            }
          };
          updateCount();
        });
      }
    }

    window.addEventListener('scroll', animateStats);
    animateStats();


     //Setup and start animation

    var typed = new Typed('#element', {
      strings: [
        'Web Developer',
        'Freelancer',
        'UI/UX Designer',
        'Digital Marketer'
      ],
      loop: true,
      typeSpeed: 120,
      backSpeed: 100,
    });



// Dark/light mode toggle js

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if(document.body.classList.contains("light")){
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
});



// AI chatbot integration js

const chatToggle = document.getElementById("chat-toggle");
const chatbot = document.getElementById("chatbot");
const chatInput = document.getElementById("chat-input");
const chatBody = document.getElementById("chat-body");
const closeChat = document.getElementById("close-chat");

/* OPEN CHAT */
chatToggle.addEventListener("click", () => {
  chatbot.style.display = "block";
});

/* CLOSE CHAT */
closeChat.addEventListener("click", () => {
  chatbot.style.display = "none";
});

/* SEND MESSAGE */
chatInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const msg = chatInput.value.trim();
    if (!msg) return;

    // USER MESSAGE (RIGHT SIDE)
    chatBody.innerHTML += `<div class="user-msg">${msg}</div>`;

    // SIMPLE AI LOGIC
let reply = "🤖 I am AI Assistant. Ask me anything about Sudip's portfolio.";

// Greeting
if (msg.toLowerCase().includes("hello") || msg.toLowerCase().includes("hi")) {
    reply = "👋 Hello! Welcome to Sudip's Portfolio.";
}

// About
else if (msg.toLowerCase().includes("about")) {
    reply = `👨‍💻 Learn more about Sudip here:
    <br><a href="#about">🔗 View About Section</a>`;
}

// Skills
else if (msg.toLowerCase().includes("skill")) {
    reply = `⚡ Sudip works with HTML, CSS, JavaScript, Python, Django, MySQL and more.
    <br><a href="#about">🔗 View Skills</a>`;
}

// Projects
else if (msg.toLowerCase().includes("project")) {
    reply = `🚀 Check out featured projects.
    <br><a href="#projects">🔗 View Projects</a>`;
}

// Services
else if (msg.toLowerCase().includes("service")) {
    reply = `💼 Explore available services.
    <br><a href="#services">🔗 View Services</a>`;
}

// Contact
else if (
    msg.toLowerCase().includes("contact") ||
    msg.toLowerCase().includes("email") ||
    msg.toLowerCase().includes("phone")
) {
    reply = `📞 Get in touch with Sudip.
    <br><a href="#contact">🔗 Contact Now</a>`;
}

//call
else if (msg.toLowerCase().includes("call")) {
    reply = `
    🚀 Ready to start your project?

    I'm available for freelance work, website development, and consultations. 
    <br /><br />

    Call To Sudip ...

    <br><br>
    <a href="tel:+918617897385" class="chat-btn">
        📞 Call Now
    </a>`;
}

// Experience
else if (msg.toLowerCase().includes("experience")) {
    reply = `🏆 Sudip has 5+ years of development experience.
    <br><a href="#about">🔗 View Experience</a>`;
}

// Hire
else if (
    msg.toLowerCase().includes("hire") ||
    msg.toLowerCase().includes("freelance")
) {
    reply = `✅ Sudip is available for freelance work.
    <br><a href="#contact">🔗 Hire Me</a>`;
}

// Portfolio
else if (msg.toLowerCase().includes("portfolio")) {
    reply = `🌐 Explore the complete portfolio.
    <br><a href="#home">🔗 Go to Home</a>`;
}

// Resume
else if (
    msg.toLowerCase().includes("cv") ||
    msg.toLowerCase().includes("resume")
) {
    reply = `📄 Resume is available.
    <br><a href="resume.pdf" target="_blank">🔗 View Resume</a>`;
}

//thanks 
else if (
    msg.toLowerCase().includes("ok") ||
    msg.toLowerCase().includes("okay")
) {
    reply = "👍 Great! Let me know if you need anything else.";
}

else if (msg.toLowerCase().includes("done")) {
    reply = "✅ Awesome! Is there anything more I can help you with?";
}

else if (
    msg.toLowerCase().includes("thanks") ||
    msg.toLowerCase().includes("thank you")
) {
    reply = "😊 You're welcome! Feel free to explore my portfolio or ask any questions.";
}

// date & Time
else if (
    msg.toLowerCase().includes("date") ||
    msg.toLowerCase().includes("time")
){
    const now = new Date();

    reply = `
    📅 ${now.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    })}
    
    <br>
    
    ⏰ ${now.toLocaleTimeString("en-IN")}
    `;
}

// Default
else {
    reply = `
    🤔 I didn't understand that.<br><br>

    Try asking:<br>
    • About Me<br>
    • Skills<br>
    • Projects<br>
    • Services<br>
    • Experience<br>
    • Contact<br>
    • Hire Me
    `;
}

    // AI MESSAGE (LEFT SIDE)
    setTimeout(() => {
      chatBody.innerHTML += `<div class="ai-msg">${reply}</div>`;
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 400);

    chatInput.value = "";
  }
});


// mouse carouser effect css
// Custom Cursor

const cursor = document.querySelector(".custom-cursor");
const dot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";
});

// Hover Animation

const hoverItems = document.querySelectorAll(
  "a, button, .project-card, .service-card, .social-link"
);

hoverItems.forEach(item => {

    item.addEventListener("mouseenter", () => {
        cursor.classList.add("cursor-hover");
    });

    item.addEventListener("mouseleave", () => {
        cursor.classList.remove("cursor-hover");
    });

});