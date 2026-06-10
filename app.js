/* QPedia - Kid-Friendly GK & AI Search Engine Logic */

// --- Curated Pre-Indexed Database of Popular Kids Questions ---
const CURATED_KNOWLEDGE = {
    "why is the sky blue": {
        title: "Why is the Sky Blue?",
        category: "Space",
        imageUrl: "https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=400&auto=format&fit=crop",
        simpleStory: "Sunlight look like white light, but it is actually made of all colors of the rainbow! The Earth is surrounded by air. When sunlight reaches the air, the blue color bounces off the tiny air pieces in every direction because it travels in short, small waves. This scattering is why we see a lovely blue sky!",
        funFacts: [
            "Sunlight is a mix of all the rainbow colors combined together.",
            "Blue light scatters more because it travels in shorter, faster waves.",
            "In space where there is no air to scatter light, the sky looks completely black!"
        ],
        quiz: [
            {
                question: "What is sunlight actually made of?",
                options: ["Only yellow light", "All the colors of the rainbow", "Invisible hot fire", "Starlight from the moon"],
                correctIndex: 1
            },
            {
                question: "Why does the blue light scatter all over the sky?",
                options: ["It travels in tiny, short waves", "It is heavier than red light", "The clouds are painted blue", "The oceans throw blue paint up"],
                correctIndex: 0
            },
            {
                question: "What does the sky look like from outer space?",
                options: ["Bright green", "Dark blue", "Pitch black", "Polka dot rainbow"],
                correctIndex: 2
            }
        ]
    },
    "who is the president of america": {
        title: "The President of the United States",
        category: "History",
        imageUrl: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=400&auto=format&fit=crop",
        simpleStory: "The President is the leader of the United States of America. They live and work in a big, famous building called the White House in Washington, D.C. The president is chosen by the citizens of America in a vote every four years to help keep the country safe and make important laws!",
        funFacts: [
            "The very first President of America was George Washington.",
            "The President works in a round office called the Oval Office.",
            "The White House has its own movie theater, bowling alley, and swimming pool!"
        ],
        quiz: [
            {
                question: "Where does the President of America live and work?",
                options: ["The Golden Palace", "The White House", "The Pentagon", "A giant skyscraper in New York"],
                correctIndex: 1
            },
            {
                question: "How often do citizens vote for a president?",
                options: ["Every year", "Every 2 years", "Every 4 years", "Every 10 years"],
                correctIndex: 2
            },
            {
                question: "Who was the very first US President?",
                options: ["Abraham Lincoln", "George Washington", "Benjamin Franklin", "Thomas Edison"],
                correctIndex: 1
            }
        ]
    },
    "what is a dinosaur": {
        title: "Dinosaurs - Ancient Giants",
        category: "Dinosaurs",
        imageUrl: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=400&auto=format&fit=crop",
        simpleStory: "Dinosaurs were amazing reptiles that ruled the Earth millions of years ago, long before humans existed! Some were as small as chickens, while others were taller than buildings and heavier than ten elephants. Sadly, a giant rock from space crashed into Earth and caused them all to disappear, leaving fossils behind.",
        funFacts: [
            "The name Dinosaur means 'Terrible Lizard', but they weren't actually lizards!",
            "Some dinosaurs like Tyrannosaurus Rex had teeth as large as bananas!",
            "Birds today are actually descended from feathered dinosaurs!"
        ],
        quiz: [
            {
                question: "What does the word 'Dinosaur' mean?",
                options: ["Super Crocodile", "Giant Monster", "Terrible Lizard", "Fossil bones"],
                correctIndex: 2
            },
            {
                question: "How do we know dinosaurs existed if they lived millions of years ago?",
                options: ["We found ancient drawings", "We found fossils and bones", "Some are still alive in zoos", "From storybooks"],
                correctIndex: 1
            },
            {
                question: "What is believed to have wiped out the dinosaurs?",
                options: ["A big space rock crash", "A giant freeze", "They ran out of water", "Alien spaceship capture"],
                correctIndex: 0
            }
        ]
    },
    "how big is the sun": {
        title: "The Glorious Sun",
        category: "Space",
        imageUrl: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=400&auto=format&fit=crop",
        simpleStory: "The Sun is a giant, hot star at the center of our solar system. It is so huge that you could fit one million Earths inside of it! The Sun gives us heat and light, which makes life possible on Earth. Even though it is super far away, it holds all our planets in orbit with its gravitational pull.",
        funFacts: [
            "The Sun is a middle-aged star and is about 4.6 billion years old!",
            "It takes only 8 minutes for light from the Sun to travel to Earth.",
            "The Sun is made of super-hot glowing gases, mostly hydrogen and helium."
        ],
        quiz: [
            {
                question: "Approximately how many Earths could fit inside the Sun?",
                options: ["One thousand", "Ten thousand", "One million", "One hundred"],
                correctIndex: 2
            },
            {
                question: "How long does it take sunlight to travel to the Earth?",
                options: ["8 minutes", "8 hours", "8 days", "1 second"],
                correctIndex: 0
            },
            {
                question: "What is the Sun actually?",
                options: ["A giant ball of burning coal", "A hot star", "A volcanic planet", "A bright crystal mirror"],
                correctIndex: 1
            }
        ]
    },
    "what do pandas eat": {
        title: "Pandas & Their Green Diet",
        category: "Animals",
        imageUrl: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&auto=format&fit=crop",
        simpleStory: "Giant Pandas are lovely fluffy bears that live in the mountain forests of China. They spend up to 12 hours every single day eating green plants called bamboo! In fact, bamboo makes up 99% of their diet, and they have a special extra thumb bone on their wrist that helps them hold the stalks tightly while munching.",
        funFacts: [
            "Pandas must eat up to 80 pounds of bamboo every day to stay full!",
            "A baby panda is born tiny, pink, and is about the size of a stick of butter!",
            "Pandas are excellent tree climbers and strong swimmers!"
        ],
        quiz: [
            {
                question: "What plant makes up almost all of a panda's diet?",
                options: ["Bamboo", "Grass", "Eucalyptus leaves", "Pineapples"],
                correctIndex: 0
            },
            {
                question: "How long do pandas spend eating every day?",
                options: ["1 hour", "5 hours", "12 hours", "20 hours"],
                correctIndex: 2
            },
            {
                question: "About what size is a newborn baby panda?",
                options: ["Size of a dog", "Size of a stick of butter", "Size of a watermelon", "Size of an egg"],
                correctIndex: 1
            }
        ]
    },
    "how do airplanes fly": {
        title: "Airplanes - Masters of Sky",
        category: "Science",
        imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&auto=format&fit=crop",
        simpleStory: "Airplanes fly because of the special shape of their wings, which is called an airfoil. As the engines push the plane forward, air moves faster over the top of the curved wing than underneath it. This difference in air speed creates an upward push called lift, which overcomes gravity and carries the heavy plane up!",
        funFacts: [
            "Wing shape forces air to move faster over the top, generating lift.",
            "The largest passenger plane can carry over 800 people at once!",
            "Autopilots do most of the flying during a normal commercial flight."
        ],
        quiz: [
            {
                question: "What is the upward force that helps an airplane fly called?",
                options: ["Gravity", "Lift", "Thrust", "Drift"],
                correctIndex: 1
            },
            {
                question: "What is the special shape of an airplane wing called?",
                options: ["Aero-loop", "Airfoil", "Jet-sail", "Wind-curver"],
                correctIndex: 1
            },
            {
                question: "What gives the airplane forward speed to glide through air?",
                options: ["The wings flapping", "The engines", "The pilot pushing pedals", "Wind currents"],
                correctIndex: 1
            }
        ]
    },
    "who is the cm of telangana state": {
        title: "Chief Minister of Telangana",
        category: "History",
        imageUrl: "https://images.unsplash.com/photo-1622365092922-e3a51f28b492?w=400",
        simpleStory: "The current Chief Minister of Telangana is A. Revanth Reddy, who took office on December 7, 2023! He is the leader of the state government and works with other ministers to make schools, roads, and cities better for everyone in Telangana.",
        funFacts: [
            "A. Revanth Reddy is the second Chief Minister of Telangana state.",
            "The Chief Minister's office and assembly are located in the capital city of Hyderabad.",
            "To become Chief Minister, a leader is voted in by the Members of the Legislative Assembly (MLAs)."
        ],
        quiz: [
            {
                question: "Who is the current Chief Minister of Telangana?",
                options: ["K. Chandrashekar Rao", "A. Revanth Reddy", "N. Chandrababu Naidu", "Y. S. Jagan Mohan Reddy"],
                correctIndex: 1
            },
            {
                question: "When did the current Chief Minister of Telangana take office?",
                options: ["December 2023", "June 2014", "August 2020", "January 2026"],
                correctIndex: 0
            },
            {
                question: "What is the capital city of Telangana where the CM works?",
                options: ["Warangal", "Hyderabad", "Nizamabad", "Secunderabad"],
                correctIndex: 1
            }
        ]
    },
    "prime minister of india": {
        title: "Prime Minister of India",
        category: "History",
        imageUrl: "https://images.unsplash.com/photo-1599008633840-052c7f756385?w=400",
        simpleStory: "The current Prime Minister of India is Narendra Modi, who has been leading the country since 2014! He is the leader of the national government, lives in New Delhi, and works to help India grow and succeed on the global stage.",
        funFacts: [
            "Narendra Modi is the 14th Prime Minister of India.",
            "Before becoming Prime Minister, he was the Chief Minister of Gujarat state.",
            "The Prime Minister lives and works in the capital city of New Delhi."
        ],
        quiz: [
            {
                question: "Who is the current Prime Minister of India?",
                options: ["Rahul Gandhi", "Narendra Modi", "Amit Shah", "Droupadi Murmu"],
                correctIndex: 1
            },
            {
                question: "What is the capital city of India where the Prime Minister lives?",
                options: ["Mumbai", "Kolkata", "New Delhi", "Chennai"],
                correctIndex: 2
            },
            {
                question: "For how many years is a Prime Minister of India elected in a term?",
                options: ["4 years", "5 years", "6 years", "3 years"],
                correctIndex: 1
            }
        ]
    },
    "president of india": {
        title: "President of India",
        category: "History",
        imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
        simpleStory: "The current President of India is Droupadi Murmu, who took office in July 2022! The President is the first citizen of India and the supreme commander of all the armed forces. She lives in a huge, beautiful palace in New Delhi called the Rashtrapati Bhavan.",
        funFacts: [
            "Droupadi Murmu is the first tribal woman to become the President of India.",
            "She resides in the Rashtrapati Bhavan, which has 340 rooms and huge gardens!",
            "The President is elected by members of Parliament and State Assemblies."
        ],
        quiz: [
            {
                question: "Who is the current President of India?",
                options: ["Pratibha Patil", "Droupadi Murmu", "Ram Nath Kovind", "Pranab Mukherjee"],
                correctIndex: 1
            },
            {
                question: "What is the name of the official palace where the President of India lives?",
                options: ["White House", "Rashtrapati Bhavan", "Red Fort", "Taj Mahal Palace"],
                correctIndex: 1
            },
            {
                question: "Droupadi Murmu is which President of India?",
                options: ["12th", "15th", "14th", "10th"],
                correctIndex: 1
            }
        ]
    },
    "governor of telangana": {
        title: "Governor of Telangana",
        category: "History",
        imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400",
        simpleStory: "The current Governor of Telangana is Jishnu Dev Varma, appointed by the President of India! The Governor acts as the constitutional head of the state, representing the central government, and lives in a beautiful mansion called the Raj Bhavan in Hyderabad.",
        funFacts: [
            "Jishnu Dev Varma previously served as the Deputy Chief Minister of Tripura.",
            "The Governor acts as the official head of the state representing the Union government.",
            "The Governor's official residence is the Raj Bhavan in Hyderabad."
        ],
        quiz: [
            {
                question: "Who is the current Governor of Telangana?",
                options: ["Jishnu Dev Varma", "C. P. Radhakrishnan", "Tamilisai Soundararajan", "E. S. L. Narasimhan"],
                correctIndex: 0
            },
            {
                question: "Who appoints the Governor of a state in India?",
                options: ["The Prime Minister", "The President of India", "The Chief Minister", "The People via voting"],
                correctIndex: 1
            },
            {
                question: "What is the name of the Governor's official house?",
                options: ["Rashtrapati Bhavan", "White House", "Raj Bhavan", "State Assembly"],
                correctIndex: 2
            }
        ]
    },
    "capital of telangana": {
        title: "Capital of Telangana - Hyderabad",
        category: "Earth",
        imageUrl: "https://images.unsplash.com/photo-1605007493699-af65834f8a00?w=400",
        simpleStory: "Hyderabad is the capital city of Telangana state! It is famous for its rich history, amazing food like Biryani, and beautiful historical monuments like the Charminar. Today, it is also a huge hub for computers, science, and space research.",
        funFacts: [
            "Hyderabad was founded over 400 years ago by Muhammad Quli Qutb Shah.",
            "It is famous for the Charminar, a monument with four beautiful minarets.",
            "Hyderabad is known as the 'City of Pearls' because of its historic pearl trade."
        ],
        quiz: [
            {
                question: "Which city is the capital of Telangana?",
                options: ["Warangal", "Hyderabad", "Nizamabad", "Karimnagar"],
                correctIndex: 1
            },
            {
                question: "Which famous monument has four minarets and is located in Hyderabad?",
                options: ["Taj Mahal", "Qutub Minar", "Charminar", "Gateway of India"],
                correctIndex: 2
            },
            {
                question: "Hyderabad is historically famous as the City of what?",
                options: ["Diamonds", "Rubies", "Pearls", "Gold"],
                correctIndex: 2
            }
        ]
    },
    "capital of india": {
        title: "Capital of India - New Delhi",
        category: "Earth",
        imageUrl: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400",
        simpleStory: "New Delhi is the capital city of India! It is where the national government works, including the Parliament and the Prime Minister. New Delhi is full of history, massive gardens, and famous monuments like the India Gate and Qutub Minar.",
        funFacts: [
            "New Delhi was designed by British architects Edwin Lutyens and Herbert Baker.",
            "The India Gate monument is a memorial built to honor brave soldiers.",
            "New Delhi houses the world's largest government residential palace, the Rashtrapati Bhavan."
        ],
        quiz: [
            {
                question: "What is the capital city of India?",
                options: ["Mumbai", "Kolkata", "New Delhi", "Bangalore"],
                correctIndex: 2
            },
            {
                question: "Which famous war memorial is located in the heart of New Delhi?",
                options: ["Gateway of India", "India Gate", "Red Fort", "Taj Mahal"],
                correctIndex: 1
            },
            {
                question: "Which river flows right alongside Delhi?",
                options: ["Ganga", "Yamuna", "Godavari", "Narmada"],
                correctIndex: 1
            }
        ]
    },
    "largest planet": {
        title: "Jupiter - The Giant Planet",
        category: "Space",
        imageUrl: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=400",
        simpleStory: "Jupiter is the absolute biggest planet in our solar system! It is a gas giant, which means it doesn't have a solid surface you could stand on. Jupiter is so huge that more than 1,300 Earths could fit inside it, and it has a famous giant storm called the Great Red Spot that has been spinning for hundreds of years!",
        funFacts: [
            "Jupiter is so big it is heavier than all other planets combined!",
            "The Great Red Spot is a giant storm that is wider than the entire Earth.",
            "Jupiter has at least 95 moons orbiting around it!"
        ],
        quiz: [
            {
                question: "Which is the largest planet in our solar system?",
                options: ["Saturn", "Jupiter", "Neptune", "Earth"],
                correctIndex: 1
            },
            {
                question: "What is Jupiter's famous Great Red Spot?",
                options: ["A giant volcano", "A massive hurricane-like storm", "A red sandy desert", "A giant lake of lava"],
                correctIndex: 1
            },
            {
                question: "Can you stand on the surface of Jupiter?",
                options: ["Yes, it is very rocky", "No, it is a gas giant with no solid surface", "Yes, but only in spacesuits", "No, because it is made of ice"],
                correctIndex: 1
            }
        ]
    },
    "longest river in the world": {
        title: "The Nile River",
        category: "Earth",
        imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400",
        simpleStory: "The Nile River is the longest river on Earth, stretching over 4,100 miles! It flows through eleven countries in Africa, most famously Egypt. Ancient Egyptians lived along the Nile and used its water to grow crops, catch fish, and transport heavy stones to build the famous pyramids.",
        funFacts: [
            "The Nile River flows from south to north, which is rare for rivers!",
            "It provided vital mud and water that allowed ancient Egyptian civilization to survive.",
            "The river is home to the massive Nile Crocodile, one of the biggest reptiles on Earth!"
        ],
        quiz: [
            {
                question: "Which is the longest river in the world?",
                options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
                correctIndex: 1
            },
            {
                question: "The Nile River is most famous for flowing through which ancient country?",
                options: ["Greece", "Rome", "Egypt", "China"],
                correctIndex: 2
            },
            {
                question: "Which giant reptile is named after and lives in this river?",
                options: ["Nile Crocodile", "Anaconda", "Komodo Dragon", "Alligator"],
                correctIndex: 0
            }
        ]
    },
    "highest mountain peak": {
        title: "Mount Everest",
        category: "Earth",
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400",
        simpleStory: "Mount Everest is the highest mountain peak in the world, standing at a whopping 29,029 feet above sea level! It is located in the beautiful Himalaya mountain range on the border between Nepal and China. It is so high that the top enters the jet stream, making it freezing cold and very hard to breathe!",
        funFacts: [
            "Mount Everest is over 60 million years old and still grows about 1.5 inches higher every year!",
            "The first people to climb to the top were Sir Edmund Hillary and Tenzing Norgay in 1953.",
            "In Nepal, the mountain is called Sagarmatha, which means 'Goddess of the Sky'."
        ],
        quiz: [
            {
                question: "Which is the highest mountain peak in the world?",
                options: ["K2", "Mount Everest", "Mount Kilimanjaro", "Mount Fuji"],
                correctIndex: 1
            },
            {
                question: "Mount Everest is located in which mountain range?",
                options: ["The Himalayas", "The Andes", "The Rockies", "The Alps"],
                correctIndex: 0
            },
            {
                question: "Who were the first people to climb to the summit of Mount Everest?",
                options: ["Neil Armstrong & Buzz Aldrin", "Edmund Hillary & Tenzing Norgay", "Marco Polo & Columbus", "Albert Einstein & Newton"],
                correctIndex: 1
            }
        ]
    }
};

const SUGGESTED_TOPICS = [
    "Why is the sky blue?",
    "Who is the president of America?",
    "What is a dinosaur?",
    "How big is the Sun?",
    "What do pandas eat?",
    "How do airplanes fly?"
];

// --- Audio Synthesis Engine (Web Audio API) ---
class AudioSynth {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    playClick() {
        if (!this.enabled) return;
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.08);

        gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.08);
    }

    playSuccess() {
        if (!this.enabled) return;
        this.init();
        const t = this.ctx.currentTime;
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Major chime)
        
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, t + idx * 0.08);
            
            gain.gain.setValueAtTime(0.08, t + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.08 + 0.25);
            
            osc.start(t + idx * 0.08);
            osc.stop(t + idx * 0.08 + 0.25);
        });
    }

    playError() {
        if (!this.enabled) return;
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 0.25);

        gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.25);
    }

    playLevelUp() {
        if (!this.enabled) return;
        this.init();
        const t = this.ctx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Triumphant ladder

        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, t + idx * 0.06);

            gain.gain.setValueAtTime(0.12, t + idx * 0.06);
            gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.06 + 0.3);

            osc.start(t + idx * 0.06);
            osc.stop(t + idx * 0.06 + 0.3);
        });
    }
    
    playMicStart() {
        if (!this.enabled) return;
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, this.ctx.currentTime);
        osc.frequency.setValueAtTime(880, this.ctx.currentTime + 0.07);

        gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.15);
    }
}

const synth = new AudioSynth();

// --- Gamification Engine ---
class GameProgress {
    constructor() {
        this.stars = parseInt(localStorage.getItem('qpedia_stars')) || 0;
        this.level = parseInt(localStorage.getItem('qpedia_level')) || 1;
        this.unlockedBadges = JSON.parse(localStorage.getItem('qpedia_badges')) || [];
    }

    addStars(amount) {
        const oldLevel = this.level;
        this.stars += amount;
        
        // Level up formula: 100 stars per level
        this.level = Math.floor(this.stars / 100) + 1;
        
        this.save();
        this.updateHUD();

        if (this.level > oldLevel) {
            this.handleLevelUp();
        }
    }

    handleLevelUp() {
        synth.playLevelUp();
        confetti.trigger(100);
        
        // Show floating notice
        const bubble = document.getElementById('qbot-speech');
        bubble.textContent = `⭐ LEVEL UP! You are now Level ${this.level}! You're becoming a super brain explorer! Keep it up! ⭐`;
        
        // Check for Level 5 badge
        if (this.level >= 5) {
            this.unlockBadge('level_5');
        }
    }

    unlockBadge(badgeId) {
        if (!this.unlockedBadges.includes(badgeId)) {
            this.unlockedBadges.push(badgeId);
            this.save();
            synth.playSuccess();
            confetti.trigger(50);
            
            // Show badge details
            const badge = BADGES.find(b => b.id === badgeId);
            if (badge) {
                setTimeout(() => {
                    alert(`🏆 BADGE UNLOCKED: "${badge.name}"!\n${badge.desc}\nYou earned 50 extra stars!`);
                    this.addStars(50);
                }, 500);
            }
        }
    }

    save() {
        localStorage.setItem('qpedia_stars', this.stars);
        localStorage.setItem('qpedia_level', this.level);
        localStorage.setItem('qpedia_badges', JSON.stringify(this.unlockedBadges));
    }

    reset() {
        this.stars = 0;
        this.level = 1;
        this.unlockedBadges = [];
        this.save();
        this.updateHUD();
    }

    updateHUD() {
        document.getElementById('stars-val').textContent = this.stars;
        document.getElementById('level-val').textContent = this.level;
        
        // Calculate progress percentage inside level (0 - 99 stars)
        const progressStars = this.stars % 100;
        document.getElementById('level-progress').style.width = `${progressStars}%`;
    }
}

const BADGES = [
    { id: 'first_question', name: 'First Discovery', desc: 'Asked your very first question!', icon: '🚀' },
    { id: 'quiz_master', name: 'Quiz Whiz', desc: 'Scored 3/3 correct answers on a quiz!', icon: '🧠' },
    { id: 'level_5', name: 'Brain Explorer', desc: 'Reached Level 5 in QPedia!', icon: '👑' },
    { id: 'science_wizard', name: 'Science Wizard', desc: 'Discovered secrets of Science!', icon: '🧪' },
    { id: 'space_cadet', name: 'Space Cadet', desc: 'Explored the stars and solar system!', icon: '🪐' },
    { id: 'animal_lover', name: 'Animal Lover', desc: 'Learned about awesome creatures!', icon: '🐯' },
    { id: 'voice_listener', name: 'Robot Talker', desc: 'Listened to Q-Bot read out loud!', icon: '🗣️' }
];

const progress = new GameProgress();

// --- Confetti Particle System ---
class ConfettiEmitter {
    constructor() {
        this.canvas = document.getElementById('confetti-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.active = false;
        
        window.addEventListener('resize', () => this.resizeCanvas());
        this.resizeCanvas();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    trigger(count = 80) {
        this.initParticles(count);
        if (!this.active) {
            this.active = true;
            this.animate();
        }
    }

    initParticles(count) {
        const colors = ['#ff007f', '#00f2fe', '#febb2c', '#42e695', '#b5179e', '#ff5e3a'];
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: this.canvas.height + Math.random() * 50, // start below screen
                size: Math.random() * 8 + 6,
                color: colors[Math.floor(Math.random() * colors.length)],
                speedX: Math.random() * 6 - 3,
                speedY: -(Math.random() * 12 + 10), // shoot up
                gravity: Math.random() * 0.2 + 0.35,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 6 - 3,
                shape: Math.random() > 0.5 ? 'circle' : 'square'
            });
        }
    }

    animate() {
        if (this.particles.length === 0) {
            this.active = false;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            return;
        }

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            
            p.x += p.speedX;
            p.y += p.speedY;
            p.speedY += p.gravity;
            p.rotation += p.rotationSpeed;

            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate((p.rotation * Math.PI) / 180);
            this.ctx.fillStyle = p.color;

            if (p.shape === 'circle') {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                this.ctx.fill();
            } else {
                this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            }
            this.ctx.restore();

            // remove if out of screen
            if (p.y > this.canvas.height + 20 || p.x < -20 || p.x > this.canvas.width + 20) {
                this.particles.splice(i, 1);
            }
        }

        requestAnimationFrame(() => this.animate());
    }
}

const confetti = new ConfettiEmitter();

// --- Smart Wikipedia Parser & Fallback NLP Engine ---
class GKFallbackEngine {
    constructor() {}

    simplifyText(text) {
        if (!text) return "Whoops, I couldn't find a description. Let's try asking another question!";
        
        // Remove text in parentheses (often citations, dates, alternative spellings)
        let clean = text.replace(/\([^)]*\)/g, "");
        
        // Normalize spaces
        clean = clean.replace(/\s+/g, " ").trim();

        // Simplify complex terms
        const vocabularyMap = {
            "approximately": "about",
            "established": "made",
            "diameter": "width",
            "terrestrial": "land",
            "indigenous": "native",
            "composed of": "made of",
            "characteristic of": "typical of",
            "initially": "at first",
            "significant": "important",
            "originated": "started",
            "primarily": "mostly",
            "constructed": "built",
            "frequently": "often",
            "utilize": "use",
            "numerous": "many",
            "temperature": "heat level",
            "atmosphere": "air blanket",
            "gravitational pull": "magnetic-like grip",
            "centuries": "hundreds of years"
        };

        let words = clean.split(" ");
        let simplifiedWords = words.map(word => {
            let cleanWord = word.toLowerCase().replace(/[^a-z]/g, "");
            if (vocabularyMap[cleanWord]) {
                // Keep punctuation
                const ending = word.substring(cleanWord.length);
                return vocabularyMap[cleanWord] + ending;
            }
            return word;
        });

        // Slice to first 3 sentences maximum for child readability
        const fullClean = simplifiedWords.join(" ");
        const sentences = fullClean.match(/[^.!?]+[.!?]+/g) || [fullClean];
        return sentences.slice(0, 3).join(" ");
    }

    generateFacts(title, text) {
        if (!text) return ["It is a fascinating topic!", "Ask more questions to explore!", "Learning is fun!"];
        
        // Clean sentences
        const clean = text.replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
        const sentences = clean.match(/[^.!?]+[.!?]+/g) || [clean];
        
        const facts = [];
        // Use sentence 2, 3, or other fragments as facts
        if (sentences.length > 1) {
            sentences.slice(1, 4).forEach(s => {
                if (s.trim().length > 15) {
                    facts.push(s.trim());
                }
            });
        }

        // Fill up if too few
        while (facts.length < 3) {
            facts.push(`Exploring **${title}** helps us understand the magical world around us.`);
            facts.push(`People love learning about **${title}** and sharing their discoveries!`);
            facts.push(`Did you know that **${title}** has hidden secrets we are still learning today?`);
        }

        return facts.slice(0, 3);
    }

    generateQuiz(title) {
        // Dynamic, funny questions that work for *any* topic search
        return [
            {
                question: `What exciting topic did we just learn about?`,
                options: [title, "A dancing marshmallow", "A robot's lost shoe", "A mountain of cotton candy"],
                correctIndex: 0
            },
            {
                question: `Where does Q-Bot get this awesome general knowledge from?`,
                options: ["A mysterious alien radio", "Wikipedia articles", "A crystal ball in the garage", "A talking dolphin"],
                correctIndex: 1
            },
            {
                question: `Why is learning about things like "${title}" important?`,
                options: ["To satisfy our curiosity!", "To build a candy fortress", "To teach cats how to fly", "It is not important at all"],
                correctIndex: 0
            }
        ];
    }
}

const fallbackEngine = new GKFallbackEngine();

// --- Main Application UI Controller ---
class QPediaApp {
    constructor() {
        this.currentQuizData = null;
        this.quizCurrentIndex = 0;
        this.quizCorrectAnswers = 0;
        
        this.ttsVoice = null;
        this.ttsSpeed = 1.0;
        this.recognition = null;
        
        // Elements
        this.searchInput = document.getElementById('search-input');
        this.searchSubmitBtn = document.getElementById('search-submit-btn');
        this.voiceSearchBtn = document.getElementById('voice-search-btn');
        this.suggestionsList = document.getElementById('suggestions-list');
        
        this.mascotImage = document.getElementById('mascot-image');
        this.qbotSpeech = document.getElementById('qbot-speech');
        this.soundToggle = document.getElementById('sound-toggle');
        
        this.answerCard = document.getElementById('answer-card');
        this.idleState = document.getElementById('card-idle-state');
        this.loadingState = document.getElementById('card-loading-state');
        this.contentState = document.getElementById('card-content-state');
        
        this.resultCategory = document.getElementById('result-category');
        this.resultTitle = document.getElementById('result-title');
        this.resultImage = document.getElementById('result-image');
        this.resultImageContainer = document.getElementById('result-image-container');
        this.readAloudBtn = document.getElementById('read-aloud-btn');
        this.quizTriggerBtn = document.getElementById('quiz-trigger-btn');
        
        this.tabBtns = document.querySelectorAll('.tab-btn');
        this.tabSimpleStory = document.getElementById('tab-simple-story');
        this.tabQuickFacts = document.getElementById('tab-quick-facts');
        this.answerSimpleText = document.getElementById('answer-simple-text');
        this.answerFactsList = document.getElementById('answer-facts-list');
        this.aiModeStatus = document.getElementById('ai-mode-status');
        
        this.categoryCards = document.querySelectorAll('.category-card');
        
        // Modals
        this.quizModal = document.getElementById('quiz-modal');
        this.closeQuizBtn = document.getElementById('close-quiz-btn');
        this.quizQuestionText = document.getElementById('quiz-question-text');
        this.quizOptionsList = document.getElementById('quiz-options-list');
        this.quizCurrentNum = document.getElementById('quiz-current-num');
        this.quizTotalNum = document.getElementById('quiz-total-num');
        this.quizResultScreen = document.getElementById('quiz-result-screen');
        this.correctCount = document.getElementById('correct-count');
        this.totalCount = document.getElementById('total-count');
        this.starsAwarded = document.getElementById('stars-awarded');
        this.finishQuizBtn = document.getElementById('finish-quiz-btn');
        
        this.trophyModal = document.getElementById('trophy-modal');
        this.trophyRoomBtn = document.getElementById('trophy-room-btn');
        this.closeTrophyBtn = document.getElementById('close-trophy-btn');
        this.badgeGrid = document.getElementById('badge-grid');
        
        this.parentPortalBtn = document.getElementById('parent-portal-btn');
        this.parentGateModal = document.getElementById('parent-gate-modal');
        this.closeGateBtn = document.getElementById('close-gate-btn');
        this.parentSettingsModal = document.getElementById('parent-settings-modal');
        this.closeSettingsBtn = document.getElementById('close-settings-btn');
        
        this.mathNum1 = document.getElementById('math-num1');
        this.mathNum2 = document.getElementById('math-num2');
        this.parentGateAnswer = document.getElementById('parent-gate-answer');
        this.submitGateBtn = document.getElementById('submit-gate-btn');
        this.gateErrorMsg = document.getElementById('gate-error-msg');
        
        this.geminiKeyInput = document.getElementById('gemini-key-input');
        this.saveApiKeyBtn = document.getElementById('save-api-key-btn');
        this.apiSaveStatus = document.getElementById('api-save-status');
        this.ttsVoiceSelect = document.getElementById('tts-voice-select');
        this.ttsSpeedSlider = document.getElementById('tts-speed-slider');
        this.ttsSpeedVal = document.getElementById('tts-speed-val');
        this.resetProgressBtn = document.getElementById('reset-progress-btn');

        this.currentUtterance = null;
    }

    init() {
        progress.updateHUD();
        this.setupEventListeners();
        this.setupSuggestions();
        this.setupSpeechRecognition();
        this.setupSpeechVoices();
        
        // Initial setup for key input
        const savedKey = localStorage.getItem('qpedia_gemini_key');
        if (savedKey) {
            this.geminiKeyInput.value = savedKey;
        }

        // Handle browser voice updates
        if (window.speechSynthesis) {
            window.speechSynthesis.onvoiceschanged = () => this.setupSpeechVoices();
        }
    }

    setupEventListeners() {
        // Sound toggle
        this.soundToggle.addEventListener('click', () => {
            synth.enabled = !synth.enabled;
            this.soundToggle.classList.toggle('muted', !synth.enabled);
            synth.playClick();
        });

        // Search events
        this.searchSubmitBtn.addEventListener('click', () => this.handleSearch());
        this.searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });

        // Category card clicks
        this.categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                synth.playClick();
                const category = card.getAttribute('data-category');
                // Pick a default topic for that category
                const matches = Object.keys(CURATED_KNOWLEDGE).filter(key => 
                    CURATED_KNOWLEDGE[key].category === category
                );
                
                if (matches.length > 0) {
                    const randomTopic = matches[Math.floor(Math.random() * matches.length)];
                    this.searchInput.value = CURATED_KNOWLEDGE[randomTopic].title;
                    this.searchQuery(randomTopic);
                } else {
                    this.searchInput.value = category;
                    this.searchQuery(category);
                }
            });
        });

        // Answer tab buttons
        this.tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                synth.playClick();
                const tabId = btn.getAttribute('data-tab');
                
                this.tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                if (tabId === 'simple-story') {
                    this.tabSimpleStory.classList.add('active');
                    this.tabQuickFacts.classList.remove('active');
                    progress.addStars(2); // star reward for reading simple story
                } else {
                    this.tabSimpleStory.classList.remove('active');
                    this.tabQuickFacts.classList.add('active');
                    progress.addStars(2); // star reward for reading quick facts
                }
            });
        });

        // Read aloud events
        this.readAloudBtn.addEventListener('click', () => this.toggleReadAloud());

        // Quiz trigger events
        this.quizTriggerBtn.addEventListener('click', () => this.startQuiz());
        this.closeQuizBtn.addEventListener('click', () => {
            synth.playClick();
            this.quizModal.classList.add('hidden');
            this.stopSpeaking();
        });
        this.finishQuizBtn.addEventListener('click', () => {
            synth.playClick();
            this.quizModal.classList.add('hidden');
        });

        // Trophy Modal
        this.trophyRoomBtn.addEventListener('click', () => this.openTrophyRoom());
        this.closeTrophyBtn.addEventListener('click', () => {
            synth.playClick();
            this.trophyModal.classList.add('hidden');
        });

        // Parent Portal Math Gate
        this.parentPortalBtn.addEventListener('click', () => this.openParentGate());
        this.closeGateBtn.addEventListener('click', () => {
            synth.playClick();
            this.parentGateModal.classList.add('hidden');
        });

        this.submitGateBtn.addEventListener('click', () => this.verifyParentGate());
        this.parentGateAnswer.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.verifyParentGate();
        });

        // Parent settings events
        this.closeSettingsBtn.addEventListener('click', () => {
            synth.playClick();
            this.parentSettingsModal.classList.add('hidden');
        });

        this.saveApiKeyBtn.addEventListener('click', () => this.saveApiKey());
        
        this.ttsSpeedSlider.addEventListener('input', (e) => {
            this.ttsSpeed = parseFloat(e.target.value);
            this.ttsSpeedVal.textContent = this.ttsSpeed.toFixed(1);
        });

        this.resetProgressBtn.addEventListener('click', () => {
            if (confirm("Parents: Are you sure you want to delete all progress? This cannot be undone!")) {
                progress.reset();
                synth.playError();
                alert("Progress has been reset!");
                this.parentSettingsModal.classList.add('hidden');
            }
        });
    }

    setupSuggestions() {
        this.suggestionsList.innerHTML = '';
        SUGGESTED_TOPICS.forEach(topic => {
            const span = document.createElement('span');
            span.className = 'suggest-tag';
            span.textContent = topic;
            span.addEventListener('click', () => {
                synth.playClick();
                this.searchInput.value = topic;
                this.handleSearch();
            });
            this.suggestionsList.appendChild(span);
        });
    }

    setupSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.lang = 'en-US';
            this.recognition.interimResults = false;
            this.recognition.maxAlternatives = 1;

            this.voiceSearchBtn.addEventListener('click', () => {
                this.stopSpeaking();
                synth.playMicStart();
                this.voiceSearchBtn.classList.add('recording');
                this.recognition.start();
            });

            this.recognition.onresult = (event) => {
                const speechResult = event.results[0][0].transcript;
                this.searchInput.value = speechResult;
                this.voiceSearchBtn.classList.remove('recording');
                this.handleSearch();
            };

            this.recognition.onspeechend = () => {
                this.recognition.stop();
                this.voiceSearchBtn.classList.remove('recording');
            };

            this.recognition.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                this.voiceSearchBtn.classList.remove('recording');
                synth.playError();
                
                let errText = "Sorry, I couldn't hear that clearly. Can you try again or type it in?";
                if (event.error === 'not-allowed') {
                    errText = "Oops! Microphone access is blocked. Please enable it in browser settings to speak to Q-Bot!";
                }
                this.qbotSpeech.textContent = errText;
            };
        } else {
            this.voiceSearchBtn.style.display = 'none'; // hide microphone if not supported
        }
    }

    setupSpeechVoices() {
        if (!window.speechSynthesis) return;
        const voices = window.speechSynthesis.getVoices();
        this.ttsVoiceSelect.innerHTML = '';
        
        // Populate options
        voices.forEach((voice, index) => {
            // Prefer english speaking voices for default general knowledge
            if (voice.lang.startsWith('en')) {
                const option = document.createElement('option');
                option.value = index;
                option.textContent = `${voice.name} (${voice.lang})`;
                this.ttsVoiceSelect.appendChild(option);
            }
        });
        
        // Select an active voice if available
        if (voices.length > 0) {
            this.ttsVoice = voices[0];
            this.ttsVoiceSelect.value = 0;
            this.ttsVoiceSelect.addEventListener('change', (e) => {
                this.ttsVoice = voices[e.target.value];
            });
        }
    }

    toggleReadAloud() {
        synth.playClick();
        if (window.speechSynthesis.speaking) {
            this.stopSpeaking();
        } else {
            this.startSpeaking();
        }
    }

    startSpeaking() {
        if (!window.speechSynthesis) return;
        this.stopSpeaking();

        const tabId = document.querySelector('.tab-btn.active').getAttribute('data-tab');
        let textToRead = "";

        if (tabId === 'simple-story') {
            textToRead = this.answerSimpleText.innerText;
        } else {
            const listItems = this.answerFactsList.querySelectorAll('li');
            textToRead = Array.from(listItems).map(li => li.innerText).join(". ");
        }

        this.currentUtterance = new SpeechSynthesisUtterance(textToRead);
        if (this.ttsVoice) {
            this.currentUtterance.voice = this.ttsVoice;
        }
        this.currentUtterance.rate = this.ttsSpeed;

        this.currentUtterance.onstart = () => {
            this.mascotImage.classList.add('talking');
            this.readAloudBtn.classList.add('playing');
            this.readAloudBtn.querySelector('span').textContent = "Stop Reading";
            progress.unlockBadge('voice_listener');
        };

        this.currentUtterance.onend = () => {
            this.mascotImage.classList.remove('talking');
            this.readAloudBtn.classList.remove('playing');
            this.readAloudBtn.querySelector('span').textContent = "Read Aloud";
        };

        this.currentUtterance.onerror = (e) => {
            console.error("Speech Synthesis error", e);
            this.mascotImage.classList.remove('talking');
            this.readAloudBtn.classList.remove('playing');
            this.readAloudBtn.querySelector('span').textContent = "Read Aloud";
        };

        window.speechSynthesis.speak(this.currentUtterance);
    }

    stopSpeaking() {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
        this.mascotImage.classList.remove('talking');
        this.readAloudBtn.classList.remove('playing');
        this.readAloudBtn.querySelector('span').textContent = "Read Aloud";
    }

    handleSearch() {
        const query = this.searchInput.value.trim();
        if (!query) return;

        synth.playClick();
        this.searchInput.blur();
        this.searchQuery(query);
    }

    async searchQuery(queryText) {
        // Toggle view states
        this.stopSpeaking();
        this.answerCard.scrollIntoView({ behavior: 'smooth' });
        this.idleState.classList.add('hidden');
        this.contentState.classList.add('hidden');
        this.loadingState.classList.remove('hidden');
        this.mascotImage.classList.add('thinking');
        this.qbotSpeech.textContent = "Let's see... looking up my library database...";

        const normalizedQuery = queryText.toLowerCase().replace(/[?.]/g, "").trim();

        // 1. Check local pre-indexed database first with keyword routing
        let matchedKey = null;
        if (CURATED_KNOWLEDGE[normalizedQuery]) {
            matchedKey = normalizedQuery;
        } else if (normalizedQuery.includes("cm") && normalizedQuery.includes("telangana")) {
            matchedKey = "who is the cm of telangana state";
        } else if ((normalizedQuery.includes("prime minister") || normalizedQuery.includes("pm")) && normalizedQuery.includes("india")) {
            matchedKey = "prime minister of india";
        } else if (normalizedQuery.includes("president") && normalizedQuery.includes("india")) {
            matchedKey = "president of india";
        } else if (normalizedQuery.includes("governor") && normalizedQuery.includes("telangana")) {
            matchedKey = "governor of telangana";
        } else if (normalizedQuery.includes("capital") && normalizedQuery.includes("telangana")) {
            matchedKey = "capital of telangana";
        } else if (normalizedQuery.includes("capital") && normalizedQuery.includes("india")) {
            matchedKey = "capital of india";
        } else if (normalizedQuery.includes("planet") && (normalizedQuery.includes("largest") || normalizedQuery.includes("biggest"))) {
            matchedKey = "largest planet";
        } else if (normalizedQuery.includes("longest river")) {
            matchedKey = "longest river in the world";
        } else if (normalizedQuery.includes("highest mountain") || normalizedQuery.includes("everest")) {
            matchedKey = "highest mountain peak";
        }

        if (matchedKey) {
            setTimeout(() => {
                this.displayResult(CURATED_KNOWLEDGE[matchedKey], true);
            }, 800);
            return;
        }

        // 2. Fetch from Wikipedia search and process
        try {
            // Search Wikipedia
            const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(queryText)}&format=json&origin=*`;
            const searchRes = await fetch(searchUrl);
            const searchData = await searchRes.json();

            if (!searchData.query || searchData.query.search.length === 0) {
                this.displayError("I searched the whole world, but I couldn't find a topic matching that. Try a different question!");
                return;
            }

            const bestTitle = searchData.query.search[0].title;
            
            // Get summary of top result
            const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(bestTitle)}`;
            const summaryRes = await fetch(summaryUrl);
            const summaryData = await summaryRes.json();

            if (summaryData.type === 'disambiguation') {
                // Pick another one or read search description snippet
                const secondItem = searchData.query.search[1]?.title || bestTitle;
                const altSummaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(secondItem)}`;
                const altSummaryRes = await fetch(altSummaryUrl);
                const altSummaryData = await altSummaryRes.json();
                this.processQueryResult(altSummaryData, queryText);
            } else {
                this.processQueryResult(summaryData, queryText);
            }

        } catch (error) {
            console.error("Wikipedia search failed", error);
            this.displayError("Oops, it seems I lost connection to my galactic library. Please check your internet!");
        }
    }

    async processQueryResult(wikiData, originalQuery) {
        const title = wikiData.title;
        const extract = wikiData.extract;
        const imageUrl = wikiData.thumbnail ? wikiData.thumbnail.source : "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400"; // default space image if thumbnail missing

        // Check if user has configured Gemini API
        const apiKey = localStorage.getItem('qpedia_gemini_key');
        if (apiKey) {
            try {
                this.qbotSpeech.textContent = "Connecting to Gemini AI to generate a cool child story...";
                const aiResult = await this.fetchGeminiAI(originalQuery, title, extract, apiKey);
                
                const result = {
                    title: title,
                    category: this.detectCategory(originalQuery, title),
                    imageUrl: imageUrl,
                    simpleStory: aiResult.simpleStory,
                    funFacts: aiResult.funFacts,
                    quiz: aiResult.quiz
                };
                
                this.displayResult(result, false, true);
                return;
            } catch (err) {
                console.error("Gemini call failed, falling back to local NLP", err);
                // Fall back to local NLP in case of API failure
            }
        }

        // Use smart local parser fallback
        const simplifiedStory = fallbackEngine.simplifyText(extract);
        const funFactsList = fallbackEngine.generateFacts(title, extract);
        const generatedQuiz = fallbackEngine.generateQuiz(title);

        const result = {
            title: title,
            category: this.detectCategory(originalQuery, title),
            imageUrl: imageUrl,
            simpleStory: simplifiedStory,
            funFacts: funFactsList,
            quiz: generatedQuiz
        };

        this.displayResult(result, false, false);
    }

    async fetchGeminiAI(originalQuery, title, extract, apiKey) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
        
        const prompt = `You are Q-Bot, an enthusiastic, super friendly, and extremely simple AI tutor for young kids. 
You have access to Google Search to fetch up-to-date and highly accurate information. 
Please verify and augment your knowledge about this topic by doing a Google Search query for "${originalQuery}". 

Wikipedia summary context: ${extract}

Using this combined knowledge, please:
1. Write a 'Simple Story' for a 7-year-old child in 2-3 sentences. Use exciting, simple words and easy-to-understand analogies. Do not exceed 80 words.
2. List exactly 3 'Fun Facts' (short bullet points) that a child would find cool or surprising. Keep them under 15 words each.
3. Generate a 3-question multiple-choice quiz about this topic. Each question must have a 'question', 'options' (an array of exactly 4 choices), and 'correctIndex' (0 to 3, matching the correct choice).

Format your response as a valid JSON object matching this structure EXACTLY:
{
  "simpleStory": "...",
  "funFacts": ["Fact 1", "Fact 2", "Fact 3"],
  "quiz": [
    {
      "question": "...",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 0
    },
    ...
  ]
}
JSON response:`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            { text: prompt }
                        ]
                    }
                ],
                tools: [
                    {
                        google_search: {}
                    }
                ],
                generationConfig: {
                    responseMimeType: "application/json"
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Gemini API Error: Status ${response.status}`);
        }

        const data = await response.json();
        const responseText = data.candidates[0].content.parts[0].text;
        
        // Clean markdown backticks if any
        let cleanJsonText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(cleanJsonText);
    }

    detectCategory(query, title) {
        const queryLower = (query + " " + title).toLowerCase();
        
        if (queryLower.match(/(dinosaur|t-rex|fossil|jurassic|triceratops|stegosaurus)/)) return "Dinosaurs";
        if (queryLower.match(/(space|sun|moon|planet|star|galaxy|astronaut|universe|orbit|mars|jupiter)/)) return "Space";
        if (queryLower.match(/(animal|dog|cat|lion|tiger|panda|bear|fish|ocean|bird|mammal|insect|shark)/)) return "Animals";
        if (queryLower.match(/(science|chemistry|physics|atom|molecule|electricity|engine|force|magnet|gravity)/)) return "Science";
        if (queryLower.match(/(history|president|war|king|queen|pyramid|castle|ancient|empire|century|built)/)) return "History";
        if (queryLower.match(/(earth|volcano|earthquake|river|mountain|weather|rain|cloud|continent)/)) return "Earth";
        
        return "General Knowledge";
    }

    displayResult(result, isCurated = false, isAI = false) {
        // Unlock category badges
        if (result.category === "Space") progress.unlockBadge('space_cadet');
        if (result.category === "Animals") progress.unlockBadge('animal_lover');
        if (result.category === "Science") progress.unlockBadge('science_wizard');
        
        // Save quiz data
        this.currentQuizData = result.quiz;
        
        // Set layout elements
        this.resultCategory.textContent = result.category;
        
        // Clear category color classes
        this.resultCategory.className = 'category-tag';
        const tagColorMap = {
            'Space': 'cat-space',
            'Animals': 'cat-animals',
            'Science': 'cat-science',
            'History': 'cat-history',
            'Dinosaurs': 'cat-dinosaurs',
            'Earth': 'cat-earth'
        };
        if (tagColorMap[result.category]) {
            this.resultCategory.classList.add(tagColorMap[result.category]);
        } else {
            this.resultCategory.classList.add('var(--grad-bubble)');
        }

        this.resultTitle.textContent = result.title;
        
        // Show Image
        if (result.imageUrl) {
            this.resultImage.src = result.imageUrl;
            this.resultImage.alt = result.title;
            this.resultImageContainer.style.display = 'block';
        } else {
            this.resultImageContainer.style.display = 'none';
        }

        // Simple story and fun facts
        this.answerSimpleText.textContent = result.simpleStory;
        
        this.answerFactsList.innerHTML = '';
        result.funFacts.forEach(fact => {
            const li = document.createElement('li');
            li.innerHTML = fact.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
            this.answerFactsList.appendChild(li);
        });

        // AI status text
        if (isCurated) {
            this.aiModeStatus.innerHTML = `<i class="fa-solid fa-circle-check icon-gold"></i> Curated Library Book`;
        } else if (isAI) {
            this.aiModeStatus.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Simplification by Gemini AI`;
        } else {
            this.aiModeStatus.innerHTML = `<i class="fa-solid fa-circle-info"></i> Styled by Q-Bot Fallback Parser`;
        }

        // Show contents
        this.loadingState.classList.add('hidden');
        this.contentState.classList.remove('hidden');
        this.mascotImage.classList.remove('thinking');
        
        // Set Q-Bot speech bubble
        this.qbotSpeech.textContent = `Aha! I found some great facts about ${result.title}! Press "Read Aloud" to hear it, or play the quiz!`;
        
        // Reset tabs
        this.tabBtns[0].classList.add('active');
        this.tabBtns[1].classList.remove('active');
        this.tabSimpleStory.classList.add('active');
        this.tabQuickFacts.classList.remove('active');

        // Award stars for searching
        progress.addStars(10);
        progress.unlockBadge('first_question');
    }

    displayError(message) {
        this.loadingState.classList.add('hidden');
        this.idleState.classList.remove('hidden');
        this.mascotImage.classList.remove('thinking');
        
        this.qbotSpeech.textContent = message;
        synth.playError();
    }

    // --- Quiz Engine ---
    startQuiz() {
        if (!this.currentQuizData || this.currentQuizData.length === 0) {
            alert("No quiz loaded for this topic yet!");
            return;
        }

        synth.playClick();
        this.stopSpeaking();
        
        this.quizCurrentIndex = 0;
        this.quizCorrectAnswers = 0;
        this.quizModal.classList.remove('hidden');
        this.quizResultScreen.classList.add('hidden');
        
        // Make sure quiz body elements are visible
        this.quizModal.querySelector('.quiz-body').style.display = 'block';
        this.quizModal.querySelector('.quiz-header').style.display = 'flex';

        this.loadQuizQuestion();
    }

    loadQuizQuestion() {
        const q = this.currentQuizData[this.quizCurrentIndex];
        this.quizCurrentNum.textContent = this.quizCurrentIndex + 1;
        this.quizTotalNum.textContent = this.currentQuizData.length;
        this.quizQuestionText.textContent = q.question;

        this.quizOptionsList.innerHTML = '';
        const letters = ['A', 'B', 'C', 'D'];
        
        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option';
            
            const spanLetter = document.createElement('span');
            spanLetter.className = 'quiz-option-letter';
            spanLetter.textContent = letters[idx];
            
            const spanText = document.createElement('span');
            spanText.textContent = opt;
            
            btn.appendChild(spanLetter);
            btn.appendChild(spanText);
            
            btn.addEventListener('click', () => this.handleQuizAnswer(idx, btn));
            
            this.quizOptionsList.appendChild(btn);
        });
    }

    handleQuizAnswer(selectedIdx, clickedBtn) {
        const q = this.currentQuizData[this.quizCurrentIndex];
        const options = this.quizOptionsList.querySelectorAll('.quiz-option');

        // Disable all options
        options.forEach(opt => opt.classList.add('disabled'));

        if (selectedIdx === q.correctIndex) {
            clickedBtn.classList.add('correct');
            synth.playSuccess();
            this.quizCorrectAnswers++;
            progress.addStars(20); // 20 stars per correct answer!
        } else {
            clickedBtn.classList.add('incorrect');
            synth.playError();
            // Show correct answer in green
            options[q.correctIndex].classList.remove('disabled');
            options[q.correctIndex].classList.add('correct');
        }

        // Wait 2 seconds and move to next question or show results
        setTimeout(() => {
            this.quizCurrentIndex++;
            if (this.quizCurrentIndex < this.currentQuizData.length) {
                this.loadQuizQuestion();
            } else {
                this.showQuizResults();
            }
        }, 2000);
    }

    showQuizResults() {
        this.quizModal.querySelector('.quiz-body').style.display = 'none';
        this.quizModal.querySelector('.quiz-header').style.display = 'none';
        this.quizResultScreen.classList.remove('hidden');

        this.correctCount.textContent = this.quizCorrectAnswers;
        this.totalCount.textContent = this.currentQuizData.length;
        
        const bonusStars = this.quizCorrectAnswers * 10 + (this.quizCorrectAnswers === 3 ? 50 : 0);
        this.starsAwarded.textContent = bonusStars;
        progress.addStars(bonusStars);

        if (this.quizCorrectAnswers === 3) {
            progress.unlockBadge('quiz_master');
            confetti.trigger(120);
        } else {
            confetti.trigger(40);
        }
    }

    // --- Modals, Parent Portal & Settings ---
    openTrophyRoom() {
        synth.playClick();
        this.badgeGrid.innerHTML = '';
        
        BADGES.forEach(badge => {
            const isUnlocked = progress.unlockedBadges.includes(badge.id);
            
            const item = document.createElement('div');
            item.className = `badge-item ${isUnlocked ? 'unlocked' : 'locked'}`;
            
            const iconWrapper = document.createElement('div');
            iconWrapper.className = 'badge-icon-wrapper';
            iconWrapper.textContent = isUnlocked ? badge.icon : '❓';
            
            const name = document.createElement('div');
            name.className = 'badge-name';
            name.textContent = badge.name;
            
            const desc = document.createElement('div');
            desc.className = 'badge-desc';
            desc.textContent = badge.desc;
            
            item.appendChild(iconWrapper);
            item.appendChild(name);
            item.appendChild(desc);
            
            this.badgeGrid.appendChild(item);
        });

        this.trophyModal.classList.remove('hidden');
    }

    openParentGate() {
        synth.playClick();
        
        // Generate random simple math question
        const n1 = Math.floor(Math.random() * 5) + 5; // 5 to 9
        const n2 = Math.floor(Math.random() * 5) + 5; // 5 to 9
        
        this.mathNum1.textContent = n1;
        this.mathNum2.textContent = n2;
        this.parentGateAnswer.value = '';
        this.gateErrorMsg.classList.add('hidden');
        
        this.parentGateModal.classList.remove('hidden');
    }

    verifyParentGate() {
        synth.playClick();
        const n1 = parseInt(this.mathNum1.textContent);
        const n2 = parseInt(this.mathNum2.textContent);
        const correct = n1 * n2;
        const answer = parseInt(this.parentGateAnswer.value);

        if (answer === correct) {
            this.parentGateModal.classList.add('hidden');
            this.parentSettingsModal.classList.remove('hidden');
            this.apiSaveStatus.textContent = '';
        } else {
            this.gateErrorMsg.classList.remove('hidden');
            synth.playError();
        }
    }

    saveApiKey() {
        synth.playClick();
        const key = this.geminiKeyInput.value.trim();
        
        if (key === '') {
            localStorage.removeItem('qpedia_gemini_key');
            this.apiSaveStatus.textContent = 'API key removed. Using offline parser.';
            this.apiSaveStatus.className = 'save-status-msg success';
        } else if (key.startsWith('AIzaSy')) {
            localStorage.setItem('qpedia_gemini_key', key);
            this.apiSaveStatus.textContent = 'Key saved successfully!';
            this.apiSaveStatus.className = 'save-status-msg success';
            synth.playSuccess();
        } else {
            this.apiSaveStatus.textContent = 'Key looks invalid. Check the text!';
            this.apiSaveStatus.className = 'save-status-msg error';
            synth.playError();
        }
    }
}

// Instantiate and start app on page load
window.addEventListener('DOMContentLoaded', () => {
    const app = new QPediaApp();
    app.init();
});
