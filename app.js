const services = [
    {name: "Calgary Public Library - ESL Programs", cat: "ESL", desc: "Free English language classes for all levels. Conversation circles, tutoring, digital resources.", contact: "calgarylibrary.ca"},
    {name: "Centre for Newcomers", cat: "Settlement", desc: "Free settlement services including language training, employment support, youth programs.", contact: "403-569-3325"},
    {name: "Calgary Catholic Immigration Society", cat: "Settlement", desc: "Comprehensive settlement services, language classes, job search support, family programs.", contact: "403-262-2006"},
    {name: "Homework Club - Calgary Library", cat: "Tutoring", desc: "Free homework help from trained volunteers at multiple library locations.", contact: "calgarylibrary.ca"},
    {name: "AccessMental Health", cat: "Mental Health", desc: "Free 24/7 mental health support for Albertans. Multilingual services available.", contact: "1-844-493-8255"},
    {name: "Calgary Immigrant Women's Association", cat: "Support", desc: "Programs for immigrant women and families including youth mentorship and counseling.", contact: "403-263-4414"},
    {name: "Bow Valley College - ESL", cat: "ESL", desc: "Government-funded English language training for permanent residents and refugees.", contact: "403-410-1400"},
    {name: "Alberta Health Services - Interpreters", cat: "Health", desc: "Free interpreter services for medical appointments in 240+ languages.", contact: "811"},
    {name: "Legal Aid Alberta", cat: "Legal", desc: "Free legal advice and representation for eligible Albertans including immigration matters.", contact: "1-866-845-3425"},
    {name: "Calgary Bridge Foundation", cat: "Youth", desc: "Programs supporting immigrant and refugee youth with mentorship and leadership.", contact: "403-290-1133"}
];

// Initialize EmailJS
emailjs.init("LliEiXal6luaHLOkF");

window.addEventListener('DOMContentLoaded', function() {
    showServices(services);
    
    document.getElementById('search').addEventListener('input', function(e) {
        const term = e.target.value.toLowerCase();
        const filtered = services.filter(s => 
            s.name.toLowerCase().includes(term) || 
            s.cat.toLowerCase().includes(term) || 
            s.desc.toLowerCase().includes(term)
        );
        showServices(filtered);
    });
    
    document.getElementById('form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const statusDiv = document.getElementById('message-status');
        const userName = document.getElementById('name').value;
        const userEmail = document.getElementById('email').value;
        const helpCategory = document.getElementById('category').value;
        const userMessage = document.getElementById('message').value;
        
        statusDiv.className = 'success';
        statusDiv.textContent = '⏳ Sending confirmation emails...';
        
        const templateParams = {
            user_name: userName,
            user_email: userEmail,
            help_category: helpCategory,
            user_message: userMessage,
            submission_date: new Date().toLocaleString()
        };
        
        // Send BOTH emails at the same time
        Promise.all([
            // Email 1: Auto-reply to user
            emailjs.send("service_xej3c4c", "template_705kwdo", templateParams),
            // Email 2: Notification to admin
            emailjs.send("service_xej3c4c", "template_rf9kcam", templateParams)
        ]).then(function(responses) {
            console.log('SUCCESS! Both emails sent:', responses);
            statusDiv.innerHTML = `
                <h3 style="margin-bottom: 15px; font-family: 'Playfair Display', serif;">✓ Emails Sent Successfully!</h3>
                <p style="margin-bottom: 10px;"><strong>Thank you, ${userName}!</strong></p>
                <p style="margin-bottom: 10px;">📧 <strong>Confirmation email sent to ${userEmail}</strong></p>
                <p style="margin-bottom: 10px;">✓ Our team has been notified of your request</p>
                <p style="margin-bottom: 10px;">✓ Check your inbox (and spam folder) for details</p>
                <p style="font-size: 0.95em; color: #6a5a7a;">A peer mentor will reach out within 2-3 business days.</p>
            `;
            document.getElementById('form').reset();
            
            setTimeout(() => { 
                statusDiv.innerHTML = ''; 
                statusDiv.className = ''; 
            }, 15000);
            
        }).catch(function(error) {
            console.log('FAILED...', error);
            statusDiv.innerHTML = `
                <p style="color: #c74a5a;">❌ Something went wrong. Please try again or email us directly at newcomerscalgary@gmail.com</p>
            `;
        });
    });
});

function showServices(list) {
    const container = document.getElementById('servicesList');
    container.innerHTML = list.map(s => `
        <div class="service">
            <span class="tag">${s.cat}</span>
            <h3>${s.name}</h3>
            <p>${s.desc}</p>
            <p><strong>Contact:</strong> ${s.contact}</p>
        </div>
    `).join('');
}
