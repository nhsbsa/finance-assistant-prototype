const message = document.querySelector('.message');
const chat = document.querySelector('.chat');
const submit = document.querySelector('.submit_message');

const scripts = [
    {
        // | means OR, so this matches any one of these words.
        // The i at the end = case-insensitive ("Price" matches too).
        match: /price|cost|quote|budget|how much/i,
        reply:
            "Most projects land between £3k and £12k depending on scope. Tell us about yours in the contact form and we'll come back with a real number within 24 hours."
    },
    {
        // Same idea: match any of these booking-related words, ignoring case.
        match: /book|call|meeting|schedule|talk/i,
        reply:
            "Great — leave your details in the contact form below and we'll send over a booking link. We reply within 24 hours."
    },
    {
        // \b is a word boundary, so \bai\b only matches "ai" as a whole word
        // (not the "ai" inside "email" or "chair").
        match: /service|offer|chatbot|voice|search|automation|content|\bai\b|build/i,
        reply:
            'We design and build websites, then wire in the AI layer: chatbots, voice agents, smart search, workflow automation, and AI content.'
    },
    {
        // ^ means "start of the text", so this only matches a greeting at the
        // very beginning. \b ends it on a word boundary so "hiya" won't match.
        match: /^(hi|hey|hello|yo)\b/i,
        reply: 'Hi! Ask me about pricing, our services, or booking a call.'
    },
   
];

const fallback = `Sorry I can't help with that! The fastest way to contact us is by phone using the following number: 123456`;

const messages = [
    {role: 'assistant', text: 'Hi! How can I help you today?'}
]

function addBubble(m){
    const bubble = document.createElement('div');
    bubble.classList.add('bubble', m.role);
    bubble.innerText = m.text;
    chat.appendChild(bubble)
    chat.scrollTop = chat.scrollHeight;
}

function showTyping(){
    const indicator = document.createElement('div');
    indicator.classList.add('bubble', 'assistant');
    indicator.innerHTML =  '<span></span><span></span><span></span>';
    chat.appendChild(indicator)
    chat.scrollTop = chat.scrollHeight;
    return indicator
}

messages.forEach(addBubble)

function submitMessage(){
    const text = message.value.trim();
    if (!text) return;

    const userMsg = {role: 'user', text}

    messages.push(userMsg)

    addBubble(userMsg)

    message.value = '';

    const reply = scripts.find((s) => s.match.test(text))?.reply ?? fallback;
    const botMsg = {role: 'assistant', text: reply};

    const indicator = showTyping();

    setTimeout(() => {
        indicator.remove();
        messages.push(botMsg);
        addBubble(botMsg)
    }, 1200)

}

submit.addEventListener('click', submitMessage);

message.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' ){
        e.preventDefault();
        submitMessage()
    }
})