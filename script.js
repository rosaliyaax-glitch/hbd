// --- Track Database containing Letters & Ordered YT Video IDs ---
const tracks = [
    {
        title: "🎵 Track 1: Hey Dude",
        subtitle: "23rd December 2025",
        content: `Okay, I still can't believe this is how everything started 😭\nLike seriously... you thought I was a dude.\n"Hey dude."\nBROOO 💀\n\nImagine the person who would later become one of the most important people in your life started off as some random "guy" you thought you met online.\n\nThe funniest part is that you were so confident about it too 😭\nLike you really looked at me and went:\n"Yep. Definitely a dude."\n\nAnd then Ranuki had to come in and save you from your own confusion by telling you I wasn't a dude 💀\nI still can't believe that happened.\n\nBut honestly?\nI'm kinda glad it did.\nBecause even though it was such a dumb and random way to meet, it became the beginning of something I never expected.\n\nIf someone told me that the person who started with a simple "hey dude" would become someone I would care about this much, I probably would've laughed at them.\n\nBut here we are.\nAnd somehow, I'm really glad that random "hey dude" happened.`,
        ytId: "a7fzkqLozwA" // "I Like Me Better" by Lauv
    },
    {
        title: "🎵 Track 2: Tapir & Tenge",
        subtitle: "The Friendship Era",
        content: `Okay, but we still need to talk about something...\nThe fact that you actually called me "Darkest" 😭\nLike, excuse me, sir??? \n\nDo you remember that? How could you do that to me 😔 (insert the most dramatic sad face ever)\nI was just there, existing, and you decided that "Darkest" was my name now 💀\nYou really looked at me and thought: "Yep. That's the one."\n\nBut to be honest... I can't even be mad because somehow all your weird nicknames became some of my favorite memories. (Yeah, I'm definitely lovesick, goddamn it 😭😭) \n\nBut seriously, how could you call me Tenge? Come on! I mean, tapirs are cute, okay? :3 See, I was calling you cute and you, you, YOU literally started calling me Tenge :( Frick you, I hate you 🥺 \n\nOkay, okay, but when you think about it, Tapir and Tenge are a lowkey goated duo fr, lol. I know you thought I was annoying and wanted to get rid of me for sure... but GUESS WHAT THOUGH? That's never gonna happen. You're stuck with me! BLEHHHH :P`,
        ytId: "lYaVNFHcpuQ" // "My Person" by Spencer Crandall
    },
    {
        title: "🎵 Track 3: The Safe Place",
        subtitle: "The Days We Got Closer",
        content: `Mhmm, do you remember those days when everything was messed up? Like when the friend group was falling apart and you and Ranuki were... idk, y'all were always going through it. I really wouldn't want to remember anything about those times, but I do because, for some damn reason, we got closer because of that. So I'm glad. \n\nI'm glad that you trusted me enough to vent to me. You say that I helped you, but it still hurts when I think about it. Imagine the person you love more than your own life having to go through all of that, and you had no way of helping.\n\nI guess at least my words brought you comfort during those times—at least that, heh. Omg, my ways of cheering you up were so dumb, I swear! At least it made you laugh, right? I hope it did... or did you lie about that? -_-\n\nAnd the Brother's Day message—I'm glad you felt it. ^^ I guess my love language is teasing. It's just my messy way of saying "I love you" :33 \n\nAnd just so you know, you're worth everything and anything, okay? I'd do anything for you, whether you believe me or not. Don't you dare leave. Please 🥺`,
        ytId: "3UV--8RA4ts" // "They Don't Know About Us" by One Direction
    },
    {
        title: "🎵 Track 4: What If I Told You I Like You",
        subtitle: "AHH GASLIGHTING FR",
        content: `God, this is so funny, I swear. I can't believe you actually fell for this! \n\nAlright, so I know you’ll never believe I had a crush on you, but what can I do? I'm so evil, bahaha. When I told you that I tied that song to Senula, I just wanted to see your reaction. I wanted to know if you’d get jealous! \n\nBut then, I don't know, you're the one who wanted to set me up with ANOTHER GUY. Ahem. Anyway, ahhh, imagine my reaction when you put that on your note! Omg, I still can't believe you liked me—even for my personality. I never thought I was likeable. I never thought YOU would like me. Wait, no... love me? I'm still confused about that. AHH DONT KILL ME!`,
        ytId: "K-OcbvqgA28" // "What If (I Told You I Like You)" by Johnny Orlando & Mackenzie Ziegler
    },
    {
        title: "🎵 Track 5: The Website",
        subtitle: "TBH, I think this deserves more appreciation",
        content: `Like okay, I remember this one line: "stop ur music" hehe. \n\nThe moment when I clicked on it, and then all those small details meant so much to me. I can't even put it into words. It's just... to think that someone would actually do something like that for me, to put in all that effort just to ask me. You don't know how much I treasure it.\n\nAhhh, the fact that I clicked on "maybe" first because I wanted to read the whole thing! I felt it a lot. It felt like you put your emotions out there in a vulnerable state, and the fact that you trusted me that much... I just felt it.`,
        ytId: "BqGCJUXEqxQ" // "Rewrite The Stars" by Anne-Marie & James Arthur
    },
    {
        title: "🎵 Track 6: Official?",
        subtitle: "2nd June 2026",
        content: `Aahh, I remember this. God, frick you, I swear! Somehow you found your way into my heart and my head. Ugh, you sneaky little thing -_-\n\nGod, I probably looked so silly that day at the exam hall because I would just randomly start smiling. My brain decided to go "hehe Adan 😭😭"\n\nOmg, WHAT HAVE YOU DONE TO ME?! 😭😭 AAAAAAAAA, I'm in love. Omg, IM IN LOVEEE, EHEHE! I can't- 😭💗\n\nOmg... God, why are you like this? Why do I like you so much? 😭💗`,
        ytId: "lcE5MpO1GLk" // "Give Me Your Forever" by Zack Tabudlo
    },
    {
        title: "🎵 Track 7: Dab Me Up",
        subtitle: "AHH THIS 🥹",
        content: `Tiff tuff bb 🥹 I'm crying.\n\nSeriously though, we actually met!!! 🥹 AAAAAAAAA, I'm never forgetting that day.\nThe car ride, the park, anddd eeeeeeee the kiss! And that hug right after, omg. And the fricking forehead kiss, AAAAAAA! Ehehe, I actually rizzed you up, didn't I? I'm tough like that 😎 :33\n\nI LOVE YOU SO DAMN MUCH. MORE THAN YOU'LL EVER KNOW.`,
        ytId: "jA1hQi9nTdo" // "Into You" by Ariana Grande
    },
    {
        title: "🎵 Track 8: Nickname Lore Fr",
        subtitle: "NAH, THE SWITCH UP IS CRAZY I SWEAR",
        content: `We actually went from calling each other:\n\nTapir & Tenge 💀\nto\nLittle Flower 🌸 & Teddy Bear 🧸\n\n😭😭😭 I can't, this is too funny!`,
        ytId: "DsoDYUMz6QY" // "Company" by Justin Bieber
    },
    {
        title: "🎵 Track ∞: To Be Continued?",
        subtitle: "Eh, you thought this was the end?",
        content: `Unfortunately for you, it isn't 😛\nBAHAHA, I AINT LEAVING FOR SHIT! BEAR WITH IT!\n\nUntil next time... 😉`,
        ytId: "6_rYJqrju8g" // "Mata Denna Lobai" by Gajindu Fonseka
    }
];

let currentTrackIndex = 0;
let ytPlayer;
let typewriterInterval;

// DOM Selectors
const landingPage = document.getElementById('landing-page');
const playerPage = document.getElementById('player-page');
const finalePage = document.getElementById('finale-page');
const openMemoriesBtn = document.getElementById('open-memories-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const letterTitle = document.getElementById('letter-title');
const letterSubtitle = document.getElementById('letter-subtitle');
const letterContent = document.getElementById('letter-content');
const currentTrackTitle = document.getElementById('current-track-title');

// --- 1. YouTube API IFrame Bootstrapper ---
function onYouTubeIframeAPIReady() {
    ytPlayer = new YT.Player('yt-player', {
        height: '0',
        width: '0',
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'disablekb': 1,
            'fs': 0,
            'host': 'https://www.youtube-nocookie.com'
        },
        events: {
            'onReady': () => console.log("Ad-free stealth audio deck loaded.")
        }
    });
}

// --- 2. Interface Navigators ---
openMemoriesBtn.addEventListener('click', () => {
    landingPage.classList.remove('active');
    playerPage.classList.add('active');
    loadTrack(currentTrackIndex);
});

// --- Typewriter Effect Function ---
function runTypewriter(text, targetElement) {
    clearInterval(typewriterInterval); // Reset active writers
    targetElement.textContent = ""; 
    
    let charIndex = 0;
    // Fast typewriter pace for legibility (approx 20ms per character)
    typewriterInterval = setInterval(() => {
        if (charIndex < text.length) {
            targetElement.textContent += text.charAt(charIndex);
            charIndex++;
            // Scroll along with typing text to prevent layout clipping
            document.querySelector('.letter-scroll').scrollTop = document.querySelector('.letter-scroll').scrollHeight;
        } else {
            clearInterval(typewriterInterval);
        }
    }, 20);
}

function loadTrack(index) {
    const track = tracks[index];
    letterTitle.textContent = track.title;
    letterSubtitle.textContent = track.subtitle;
    
    // Trigger the dynamic typewriter render
    runTypewriter(track.content, letterContent);
    
    currentTrackTitle.textContent = index === tracks.length - 1 ? "TRACK ∞" : `TRACK 0${index + 1}`;
    
    // Play hidden YouTube feed
    if (ytPlayer && ytPlayer.loadVideoById) {
        ytPlayer.loadVideoById({
            videoId: track.ytId,
            suggestedQuality: 'small'
        });
    }
}

prevBtn.addEventListener('click', () => {
    if (currentTrackIndex > 0) {
        currentTrackIndex--;
        loadTrack(currentTrackIndex);
    }
});

nextBtn.addEventListener('click', () => {
    if (currentTrackIndex < tracks.length - 1) {
        currentTrackIndex++;
        loadTrack(currentTrackIndex);
    } else {
        triggerGrandFinale();
    }
});

// --- 3. Grand Birthday Finale Sequencer ---
function triggerGrandFinale() {
    playerPage.classList.remove('active');
    finalePage.classList.add('active');
    clearInterval(typewriterInterval);

    if (ytPlayer && ytPlayer.stopVideo) {
        ytPlayer.stopVideo();
    }

    const teddyContainer = document.getElementById('teddy-container');
    const bdayTitle = document.getElementById('birthday-title');
    const promiseScroll = document.getElementById('promise-scroll');

    // Run Kawaii Emojis
    startRain();

    // Step 1: Teddy waddles in from distance
    setTimeout(() => {
        teddyContainer.classList.add('walks-in');
    }, 500);

    // Step 2: Birthday heading fades in beautifully
    setTimeout(() => {
        bdayTitle.classList.remove('hidden');
        setTimeout(() => {
            bdayTitle.classList.add('visible');
        }, 100);
    }, 4500);

    // Step 3: Promise scroll unravels beautifully downwards
    setTimeout(() => {
        promiseScroll.classList.remove('hidden');
        setTimeout(() => {
            promiseScroll.classList.add('unravel');
        }, 100);
    }, 6500);
}

// --- 4. Kawaii Emoji Rain Particle Engine ---
const canvas = document.getElementById('rainCanvas');
const ctx = canvas.getContext('2d');

let animationFrameId;
let particles = [];
const kawaiiEmojis = ['🧸', '🌸', '💖', '🎀', '✨', '🥺', '🍬', '🌷', '💘'];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class RainParticle {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -40;
        this.size = Math.random() * 15 + 18;
        this.speedY = Math.random() * 1.5 + 1.2;
        this.speedX = Math.random() * 1 - 0.5;
        this.emoji = kawaiiEmojis[Math.floor(Math.random() * kawaiiEmojis.length)];
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 1.5 - 0.75;
        this.opacity = Math.random() * 0.4 + 0.6;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height + 40) {
            this.reset();
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = this.opacity;
        ctx.font = `${this.size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, 0, 0);
        ctx.restore();
    }
}

function startRain() {
    particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push(new RainParticle());
    }
    loop();
}

function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    animationFrameId = requestAnimationFrame(loop);
}
