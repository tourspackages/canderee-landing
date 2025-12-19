// Canderee Travel Chatbot - Knowledge Base & Logic

// ===== Knowledge Base =====
const knowledgeBase = {
    greetings: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "greetings"],

    // Main services info
    services: {
        flights: {
            keywords: ["flight", "flights", "fly", "flying", "airline", "airplane", "plane", "book flight", "air travel"],
            response: `✈️ **Flight Bookings**

We help you redeem your points for flights on ALL major airlines:
• **Domestic flights** - Starting from just 7,500 points
• **International flights** - Economy, Business & First Class
• **Award flights** - We find the best availability

Airlines we work with:
American, United, Delta, Southwest, JetBlue, Alaska, and 50+ international carriers.

📞 **Call (855) 444-9222** to book your flight today!`
        },
        hotels: {
            keywords: ["hotel", "hotels", "stay", "accommodation", "lodging", "resort", "room", "book hotel", "marriott", "hilton", "hyatt"],
            response: `🏨 **Hotel Reservations**

Redeem your points at 500,000+ properties worldwide:
• **Luxury resorts** - 5-star properties at discounted rates
• **Business hotels** - Perfect for work travel
• **Boutique stays** - Unique experiences
• **All-inclusive resorts** - No surprise costs

Hotel partners: Marriott, Hilton, Hyatt, IHG, Best Western, and more!

✨ **Bonus:** We can often get you room upgrades!

📞 **Call (855) 444-9222** to book your stay!`
        },
        vacations: {
            keywords: ["vacation", "vacations", "package", "packages", "trip", "travel package", "holiday", "getaway", "all inclusive", "honeymoon"],
            response: `🏝️ **Vacation Packages**

Complete travel packages using your points:
• **Beach getaways** - Caribbean, Mexico, Hawaii
• **European adventures** - Paris, Rome, Barcelona
• **Cruises** - Caribbean, Alaska, Mediterranean
• **All-inclusive** - Flights + Hotels + Activities
• **Honeymoon packages** - Romantic destinations

We handle EVERYTHING - you just pack and go!

📞 **Call (855) 444-9222** to plan your dream vacation!`
        },
        carRentals: {
            keywords: ["car", "cars", "rental", "rent a car", "car rental", "vehicle", "driving", "suv", "sedan"],
            response: `🚗 **Car Rentals**

Use your points for wheels at your destination:
• **All major brands** - Hertz, Enterprise, Avis, Budget, National
• **Vehicle types** - Compact, Sedan, SUV, Luxury, Minivan
• **Airport pickup** - Convenient locations worldwide
• **No hidden fees** - What you see is what you pay
• **Free cancellation** - Flexibility when you need it

📞 **Call (855) 444-9222** to book your rental car!`
        }
    },

    // Points & rewards info
    points: {
        keywords: ["points", "rewards", "miles", "redeem", "redemption", "how many points", "points value", "transfer points", "credit card points"],
        response: `💳 **Points & Rewards Redemption**

We accept ALL major rewards programs:

**Credit Card Points:**
• Chase Ultimate Rewards
• Amex Membership Rewards
• Capital One Miles
• Citi ThankYou Points

**Airline Miles:**
• American AAdvantage
• Delta SkyMiles
• United MileagePlus
• Southwest Rapid Rewards

**Hotel Points:**
• Marriott Bonvoy
• Hilton Honors
• IHG Rewards
• World of Hyatt

📞 **Call (855) 444-9222** with your points balance - we'll find the best redemption value!`
    },

    // Process info
    howItWorks: {
        keywords: ["how", "process", "work", "how does it work", "steps", "what do i do", "get started", "start"],
        response: `🚀 **How It Works - 3 Easy Steps**

**Step 1: Tell Us Your Points**
Share your credit card points, airline miles, or hotel rewards balance with us.

**Step 2: Get Personalized Options**
Our travel experts analyze your points and find the BEST redemption options for flights, hotels, or vacation packages.

**Step 3: Book & Travel**
We handle all the booking details. You just pack your bags and enjoy your trip!

✨ **It's that simple!** We do the hard work, you enjoy the travel.

📞 **Call (855) 444-9222** to get started now!`
    },

    // Pricing/cost info
    pricing: {
        keywords: ["price", "pricing", "cost", "fee", "fees", "charge", "how much", "expensive", "cheap", "free"],
        response: `💰 **Service & Pricing**

**Our Promise:**
• **No service fees** for most redemptions
• **Best value guarantee** - We find optimal point usage
• **Transparent pricing** - No hidden costs
• **Save up to 50%** compared to booking directly

**What You Pay:**
✅ Your points cover the travel
✅ Taxes and fees may apply (we'll disclose upfront)
✅ No surprise charges

📞 **Call (855) 444-9222** for a free quote on your trip!`
    },

    // Contact info
    contact: {
        keywords: ["contact", "phone", "call", "email", "reach", "support", "help me", "speak", "talk", "agent", "human", "representative"],
        response: `📞 **Contact Us**

We're here to help 24/7!

**Phone:** (855) 444-9222
📧 **Email:** support@canderee.online
🌐 **Website:** canderee.online

**Hours:** 24 hours a day, 7 days a week

Our friendly travel experts are standing by to help you maximize your points!

👆 **Click the call button above or dial (855) 444-9222 now!**`
    },

    // Default response
    default: `I'd be happy to help you with your travel needs! 🌍

Here's what I can assist with:
• ✈️ **Flights** - Domestic & international
• 🏨 **Hotels** - 500,000+ properties
• 🏝️ **Vacations** - Complete packages
• 🚗 **Car Rentals** - All major brands

Or ask me about:
• Points redemption
• How it works
• Pricing & fees

📞 **For personalized help, call (855) 444-9222**`
};

// Initial questions for conversation flow
const conversationFlow = {
    initial: {
        message: `👋 Hi there! Welcome to **Canderee**!

I'm here to help you redeem your points for amazing travel experiences.

What are you looking to book today?`,
        quickReplies: ["✈️ Flights", "🏨 Hotels", "🏝️ Vacation Packages", "🚗 Car Rentals", "💳 Points Info"]
    }
};

// ===== Chatbot State & Functions =====
let chatOpen = false;
let conversationStarted = false;

// Initialize chatbot on page load
document.addEventListener('DOMContentLoaded', function () {
    // Auto-open chat after 3 seconds
    setTimeout(() => {
        if (!chatOpen) {
            openChat();
        }
    }, 3000);
});

// Toggle chat visibility
function toggleChat() {
    if (chatOpen) {
        closeChat();
    } else {
        openChat();
    }
}

// Open chat
function openChat() {
    const container = document.getElementById('chatbot-container');
    const trigger = document.getElementById('chatTrigger');

    container.classList.add('active');
    trigger.style.display = 'none';
    chatOpen = true;

    // Start conversation if not started
    if (!conversationStarted) {
        startConversation();
        conversationStarted = true;
    }
}

// Close chat
function closeChat() {
    const container = document.getElementById('chatbot-container');
    const trigger = document.getElementById('chatTrigger');

    container.classList.remove('active');
    trigger.style.display = 'flex';
    chatOpen = false;
}

// Start conversation with greeting
function startConversation() {
    const messages = document.getElementById('chatMessages');
    const quickReplies = document.getElementById('quickReplies');

    // Add initial bot message
    addMessage(conversationFlow.initial.message, 'bot');

    // Add quick replies
    showQuickReplies(conversationFlow.initial.quickReplies);
}

// Add message to chat
function addMessage(text, sender) {
    const messages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;

    // Convert markdown-like text to HTML
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\n/g, '<br>');

    messageDiv.innerHTML = text;
    messages.appendChild(messageDiv);

    // Scroll to bottom
    messages.scrollTop = messages.scrollHeight;
}

// Show quick reply buttons
function showQuickReplies(replies) {
    const container = document.getElementById('quickReplies');
    container.innerHTML = '';

    replies.forEach(reply => {
        const button = document.createElement('button');
        button.className = 'quick-reply';
        button.textContent = reply;
        button.onclick = () => handleQuickReply(reply);
        container.appendChild(button);
    });
}

// Handle quick reply click
function handleQuickReply(reply) {
    // Add user message
    addMessage(reply, 'user');

    // Clear quick replies
    document.getElementById('quickReplies').innerHTML = '';

    // Process response
    setTimeout(() => {
        processUserInput(reply);
    }, 500);
}

// Send message from input
function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();

    if (message) {
        addMessage(message, 'user');
        input.value = '';

        // Clear quick replies
        document.getElementById('quickReplies').innerHTML = '';

        // Process response
        setTimeout(() => {
            processUserInput(message);
        }, 500);
    }
}

// Handle enter key
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Process user input and generate response
function processUserInput(input) {
    const lowerInput = input.toLowerCase();
    let response = '';
    let quickReplies = [];

    // Check for greetings
    if (knowledgeBase.greetings.some(g => lowerInput.includes(g))) {
        response = conversationFlow.initial.message;
        quickReplies = conversationFlow.initial.quickReplies;
    }
    // Check for flights
    else if (knowledgeBase.services.flights.keywords.some(k => lowerInput.includes(k))) {
        response = knowledgeBase.services.flights.response;
        quickReplies = ["🏨 Hotels", "🏝️ Vacation Packages", "💳 Points Info", "📞 Contact Us"];
    }
    // Check for hotels
    else if (knowledgeBase.services.hotels.keywords.some(k => lowerInput.includes(k))) {
        response = knowledgeBase.services.hotels.response;
        quickReplies = ["✈️ Flights", "🚗 Car Rentals", "💳 Points Info", "📞 Contact Us"];
    }
    // Check for vacations
    else if (knowledgeBase.services.vacations.keywords.some(k => lowerInput.includes(k))) {
        response = knowledgeBase.services.vacations.response;
        quickReplies = ["✈️ Flights", "🏨 Hotels", "💳 Points Info", "📞 Contact Us"];
    }
    // Check for car rentals
    else if (knowledgeBase.services.carRentals.keywords.some(k => lowerInput.includes(k))) {
        response = knowledgeBase.services.carRentals.response;
        quickReplies = ["✈️ Flights", "🏨 Hotels", "💳 Points Info", "📞 Contact Us"];
    }
    // Check for points info
    else if (knowledgeBase.points.keywords.some(k => lowerInput.includes(k))) {
        response = knowledgeBase.points.response;
        quickReplies = ["✈️ Flights", "🏨 Hotels", "🏝️ Vacations", "📞 Contact Us"];
    }
    // Check for how it works
    else if (knowledgeBase.howItWorks.keywords.some(k => lowerInput.includes(k))) {
        response = knowledgeBase.howItWorks.response;
        quickReplies = ["✈️ Flights", "💳 Points Info", "💰 Pricing", "📞 Contact Us"];
    }
    // Check for pricing
    else if (knowledgeBase.pricing.keywords.some(k => lowerInput.includes(k))) {
        response = knowledgeBase.pricing.response;
        quickReplies = ["✈️ Flights", "🏨 Hotels", "💳 Points Info", "📞 Contact Us"];
    }
    // Check for contact
    else if (knowledgeBase.contact.keywords.some(k => lowerInput.includes(k))) {
        response = knowledgeBase.contact.response;
        quickReplies = ["✈️ Flights", "🏨 Hotels", "🏝️ Vacations", "💳 Points Info"];
    }
    // Default response
    else {
        response = knowledgeBase.default;
        quickReplies = conversationFlow.initial.quickReplies;
    }

    // Add typing indicator effect
    addMessage("...", 'bot');

    setTimeout(() => {
        // Remove typing indicator
        const messages = document.getElementById('chatMessages');
        messages.removeChild(messages.lastChild);

        // Add actual response
        addMessage(response, 'bot');

        // Show quick replies
        if (quickReplies.length > 0) {
            showQuickReplies(quickReplies);
        }
    }, 800);
}

// Expose functions globally
window.openChat = openChat;
window.closeChat = closeChat;
window.toggleChat = toggleChat;
window.sendMessage = sendMessage;
window.handleKeyPress = handleKeyPress;
