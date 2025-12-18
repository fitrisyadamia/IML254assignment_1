// Function to load content dynamically
function loadContent(section) {
    // Update active button
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes(getButtonText(section))) {
            btn.classList.add('active');
        }
    });
    
    // Define content for each section
    const content = {
        'home': `
            <div id="home-content" class="content-section">
                <h2>Welcome to My Personal Website</h2>
                <p>Hello! I'm <span class="highlight">Fitrisya Damia</span>, a passionate Library Informatics student currently studying at UiTM Cawangan Kedah. This website serves as my digital resume and a space to share my journey, skills, and interests with the world.</p>
                
                <div class="home-quick-links">
                    <h3>Quick Access:</h3>
                    <div class="quick-links">
                        <a href="#biodata" onclick="loadContent('biodata')"> View My Biodata</a>
                        <a href="#gallery" onclick="loadContent('gallery')"> Browse My Gallery</a>
                        <a href="#contact" onclick="loadContent('contact')"> Get In Touch</a>
                    </div>
                </div>
                
        `,
        'biodata': `
            <div id="biodata-content" class="content-section">
                <h2>Personal Biodata</h2>
                
                <table>
                    <tr>
                        <th>Information</th>
                        <th>Details</th>
                        <th>Additional Info</th>
                    </tr>
                    <tr>
                        <td><strong>Full Name</strong></td>
                        <td>Fitrisya Damia binti Mohd Azreen</td>
                        <td>As per official documents</td>
                    </tr>
                    <tr>
                        <td><strong>Date of Birth</strong></td>
                        <td>17th November 2005</td>
                        <td>Age: 20 years old</td>
                    </tr>
                    <tr>
                        <td><strong>Place of Birth</strong></td>
                        <td>SALAM Shah Alam Specialist Hospital </td>
                        <td>Shah Alam, Selangor</td>
                    </tr>
                    <tr>
                        <td><strong>Nationality</strong></td>
                        <td>Malaysian</td>
                        <td>Proudly Malaysian</td>
                    </tr>
                    <tr>
                        <td><strong>Current Location</strong></td>
                        <td>Merbok, Sungai Petani, Kedah</td>
                        <td>Studying at UiTM</td>
                    </tr>
                    <tr>
                        <td><strong>Languages</strong></td>
                        <td>Malay, English,</td>
                        <td>Fluent in Malay & English</td>
                    </tr>
                </table>
                
                <p>I'm a <span class="highlight">curious and motivated individual</span> with a passion for technology and creative expression. I've been fascinated by the power of code ever since I was a kid. Therefore, I am very grateful for this oppoturnity to learn this subject, here in UiTM.</p>
                
                <p>Apart from that, beyond academics, I value <em>family, friendships, and personal growth</em>. I believe in maintaining a balance between technical skills and human connections.</p>
            </div>
        `,
        'education': `
            <div id="education-content" class="content-section">
                <h2>Education Background</h2>
                
                <h3>Current Studies</h3>
                <p>I'm currently pursuing my studies at <strong>Universiti Teknologi MARA (UiTM) Cawangan Kedah</strong> in the field of Library Informatics.</p>
                
                <h3>Educational Timeline</h3>
                <table>
                    <tr>
                        <th>Year</th>
                        <th>Institution</th>
                        <th>Qualification</th>
                    </tr>
                    <tr>
                        <td>2024 - Present</td>
                        <td>Universiti Teknologi MARA (UiTM) Cawangan Kedah</td>
                        <td>Diploma in Library Informatics</td>
                    </tr>
                    <tr>
                        <td>2023</td>
                        <td>Uiniversiti Teknologi MARA (UiTM) Cawangan Melaka</td>
                        <td>Pre-Diploma</td>
                    </tr>
                    <tr>
                        <td>2018 - 2022</td>
                        <td>Sekolah Menengah Kebangsaan Sultan Salahuddin Abdul Aziz Shah (SMK SSAAS) Shah Alam</td>
                        <td>SPM</td>
                    </tr>
                </table>
                
                <p>Throughout my academic journey, I've developed not just technical knowledge but also <span class="highlight">critical thinking, problem-solving, and collaboration skills</span> that I believe are essential for success in this era of globalisation.</p>
              
            </div>
        `,
        'skills': `
            <div id="skills-content" class="content-section">
                <h2>Skills & Capabilities</h2>
                
                <h3>Technical Skills</h3>
                <div class="skills-list">
                    <div class="skill-tag">Microsoft Excel</div>
                    <div class="skill-tag">Microsoft Word</div>
                    <div class="skill-tag">Adobe Animate</div>
                    <div class="skill-tag">Adobe Illustrator</div>
                    <div class="skill-tag">Adobe Photoshop</div>
                    <div class="skill-tag">Canva</div>
                    <div class="skill-tag">Microsoft Powerpoint</div>
                </div>
                
                <h3>Soft Skills</h3>
                <div class="skills-list">
                    <div class="skill-tag">Creative Thinking</div>
                    <div class="skill-tag">Problem Solving</div>
                    <div class="skill-tag">Communication</div>
                    <div class="skill-tag">Time Management</div>
                    <div class="skill-tag">Team Collaboration</div>
                    <div class="skill-tag">Adaptability</div>
                </div>
                                
                <p>I believe in <em>continuous learning</em> and regularly update my skills through tutorials, online learning, and hands-on projects like this website.</p>
            </div>
        `,
        'gallery': `
            <div id="gallery-content" class="content-section">
                <h2>My Gallery</h2>
                <p>Here are some moments from my life that I'd like to share with you. Each image tells a story about my journey, interests, and experiences.</p>
                
                <div class="image-container">
                    <!-- Replace these with your actual images -->
                    <img src="picture1.jpg" alt="Academic achievement moment" class="thumbnail" onclick="openLightbox(this)" />
                    <img src="picture2.jpg" alt="Working on a project" class="thumbnail" onclick="openLightbox(this)" />
                    <img src="picture3.jpg" alt="Campus life at UiTM" class="thumbnail" onclick="openLightbox(this)" />
                    <img src="cat1.jpg" alt="Pursuing my hobbies" class="thumbnail" onclick="openLightbox(this)" />
                    <img src="cat2.jpg" alt="Team activity with friends" class="thumbnail" onclick="openLightbox(this)" />
                    <img src="cat3.jpg" alt="My creative work" class="thumbnail" onclick="openLightbox(this)" />
		    
		    <div onclick="openVideoLightbox(this)">
    <video width="320" height="240" controls class="thumbnail" preload="metadata">
        <source src="orked.mp4" type="video/mp4">
    </video>
</div>

                <p>I enjoy capturing moments that matter. Whether it's my beloved cats, spending time with friends, a scenic view, or my favourite drink. Photography helps me appreciate the journey and not just the destination.</p>
            </div>
        `,
        'thoughts': `
            <div id="thoughts-content" class="content-section">
                <h2>My Thoughts</h2>
                <p>This section is where i share my thoughts about food, music, and novel!</p>
                
                <div class="thought-box">
                    <h3>My Favourite Food</h3>
                    <p class="date">Chicken Dumpling Soup</p>
                    <p>My late grandmother used to cooked them for me almost everyday. Also, I think other people will enjoy eating them too, especially when you are feeling sick. Because the warm of the soup and the delicious taste of the chicken dumpling hit just perfect into your stomach .</p>
                    
                </div>
                
                <div class="thought-box">
                    <h3>My Kind of Music</h3>
                    <p class="date">My favourite Indie group music</p>
                    <p>I like the Indie/Pop band, Hujan! All of their songs have great lyrics and their own unique meanings behind it.</p>
                </div>
                
                <div class="thought-box">
                    <h3>My Favourite Novel Series</h3>
                    <p class="date">Harry Potter Novels</p>
                    <p>I enjoy my own time reading Harry Potter series and I definitely can re-read them forever without getting bored.</p>
                </div>
                
                <p>I also love watching videos of bakery making or producing their pastries. I really appriciate if you give it a watch too! The link provided is my favourite one to watch. It is a video about a <a href="https://youtu.be/wLtVgLt7dBA?si=4yeQHwYKf16vhFHk" target="_blank" style="color: #6a5acd;">Bakery that makes 14 kinds of patries every day</a></p>
            </div>
        `,
        'contact': `
            <div id="contact-content" class="content-section">
                <h2>Contact Me</h2>
                <p>Feel free to reach out for any inquiries.</p>
                
                <div style="display: flex; flex-wrap: wrap; gap: 30px; margin: 20px 0;">
                    <div style="flex: 1; min-width: 250px;">
                        <h3>Contact Information</h3>
                        <p><strong>Email:</strong> <a href="mailto:dfitrisya4@gmail.com" style="color: #6a5acd;">dfitrisya4@gmail.com</a></p>
                        <p><strong>GitHub:</strong> <a href="https://github.com/fitrisya2024530515" target="_blank" style="color: #6a5acd;">fitrisya2024530515</a></p>
                        <p><strong>Contact Number:</strong> <a href="tel:+60166284726">016-6284726</a></p>
                        <p><strong>Location:</strong> Selangor, Malaysia</p>
                    </div>
                    
        `,
        'hobbies': `
            <div id="hobbies-content" class="content-section">
                <h2>Hobbies & Personal Interests</h2>
                
                <table>
                    <tr>
                        <th>Hobby/Interest</th>
                        <th>Description</th>
                        <th>Why I Love It</th>
                    </tr>
                    <tr>
                        <td><strong>Photography</strong></td>
                        <td>Capturing landscape and urban scenes and moments with my camera</td>
                        <td>I can see the world from different perspectives as well as preserve memories</td>
                    </tr>
                    <tr>
                        <td><strong>Reading Novels</strong></td>
                        <td>Staying productive during leisure time</td>
                        <td>I frequently read fantasy, fiction, and thriller genre of novels, as it strengthen my imagination, deepen my empathy, and sharpen my mind by thinking out of the box.</td>
                    </tr>
                    <tr>
                        <td><strong>Hiking & Nature Walks</strong></td>
                        <td>Exploring natural trails and parks</td>
                        <td>I get to explore the flora and fauna </td>
                    </tr>
                    <tr>
                        <td><strong>Vlogging</strong></td>
                        <td>Creating and editing short videos</td>
                        <td>I love taking random videos of my daily life activities</td>
                    </tr>
                    <tr>
                        <td><strong>Baking</strong></td>
                        <td>Trying new recipes and baking techniques</td>
                        <td>I enjoy experimenting with new recipes, particularly global pastries. It requires precision, creativity, and skills which I find it a very fun activity to do.</</td>
                    </tr>
                </table>
                
                <h3>My Favorite Quote</h3>
                <blockquote style="font-style: italic; border-left: 4px solid #9370db; padding-left: 15px; margin: 20px 0; color: #6a5acd;">
                    "The only way to do great work is to love what you do." - Steve Jobs
                </blockquote>
                
                <p>Fortunately, my hobbies and interests keep me balanced and often provide unexpected inspiration for my daily life!</p>
                
            </div>
        `
    };
    
    // Load the content
    document.getElementById('content-area').innerHTML = content[section] || content['home'];
    
    // Re-initialize form submission if contact form is loaded
    if (section === 'contact') {
        initializeContactForm();
    }
    
    // Update URL hash
    window.location.hash = section;
}

// Helper function to get button text
function getButtonText(section) {
    const buttonTexts = {
        'home': 'Home',
        'biodata': 'Biodata',
        'education': 'Education',
        'skills': 'Skills',
        'gallery': 'Gallery',
        'thoughts': 'Thoughts',
        'contact': 'Contact',
        'hobbies': 'Hobbies'
    };
    return buttonTexts[section] || '';
}

// Initialize contact form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            
            // Simple validation
            if (name && email && subject) {
                alert(`Thank you ${name}! Your message has been received. I'll get back to you at ${email} soon.`);
                contactForm.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
}

// Lightbox function for gallery images
function openLightbox(imgElement) {
    const lightbox = document.createElement('div');
    lightbox.style.position = 'fixed';
    lightbox.style.top = '0';
    lightbox.style.left = '0';
    lightbox.style.width = '100%';
    lightbox.style.height = '100%';
    lightbox.style.backgroundColor = 'rgba(0,0,0,0.9)';
    lightbox.style.display = 'flex';
    lightbox.style.justifyContent = 'center';
    lightbox.style.alignItems = 'center';
    lightbox.style.zIndex = '1000';
    
    const lightboxImg = document.createElement('img');
    lightboxImg.src = imgElement.src;
    lightboxImg.alt = imgElement.alt;
    lightboxImg.style.maxWidth = '90%';
    lightboxImg.style.maxHeight = '90%';
    lightboxImg.style.borderRadius = '10px';
    lightboxImg.style.boxShadow = '0 0 30px rgba(255,255,255,0.1)';
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '✕';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '20px';
    closeBtn.style.right = '30px';
    closeBtn.style.fontSize = '30px';
    closeBtn.style.background = 'none';
    closeBtn.style.border = 'none';
    closeBtn.style.color = 'white';
    closeBtn.style.cursor = 'pointer';
    
    closeBtn.addEventListener('click', function() {
        document.body.removeChild(lightbox);
    });
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            document.body.removeChild(lightbox);
        }
    });
    
    lightbox.appendChild(lightboxImg);
    lightbox.appendChild(closeBtn);
    document.body.appendChild(lightbox);
}

// Load content based on URL hash on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check for hash in URL
    const hash = window.location.hash.substring(1);
    if (hash && ['home', 'biodata', 'education', 'skills', 'gallery', 'thoughts', 'contact', 'hobbies'].includes(hash)) {
        loadContent(hash);
    } else {
        loadContent('home');
    }
    
    // Initialize home page contact form if exists
    initializeContactForm();
});