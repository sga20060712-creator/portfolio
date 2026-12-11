(function (global) {
    'use strict';

    const PROFILE = {
        name: 'Sanjay G',
        email: 'sga20060712@gmail.com',
        githubUrl: 'https://github.com/sga20060712-creator',
        linkedinUrl: 'https://www.linkedin.com/in/sanjay-g-guruswamy/',
        resumeUrl: 'resume.pdf'
    };

    const PROJECT_CATEGORIES = [
        'All',
        'AI & Machine Learning',
        'Full-Stack Development',
        'Robotics & Simulation',
        'Games & 3D Graphics'
    ];

    const PROJECTS = [
        {
            id: 'truthlens',
            index: '01',
            track: 'real-world',
            title: 'TruthLens',
            primaryCategory: 'AI & Machine Learning',
            categories: ['AI & Machine Learning'],
            status: 'In Development',
            statusType: 'in-development',
            repoUrl: 'https://github.com/sga20060712-creator',
            summary:
                'AI-powered media authenticity and deepfake detection project focused on inspecting images, video frames, and audio for potential manipulation.',
            overview:
                'TruthLens is an ongoing applied AI project designed to evaluate media authenticity across images, extracted video frames, and audio clips, paired with forensic visualization.',
            problem:
                'Manipulated images, videos, and synthetic audio are increasingly difficult to distinguish visually or aurally without structured multi-modal inspection tools.',
            solution:
                'Designing an integrated forensic pipeline that examines image artifacts, sampled video frames, and voice characteristics to flag potential manipulation and visualize suspicious regions.',
            featuresLabel: 'Planned Analysis Scope',
            features: [
                'Image authenticity analysis (planned).',
                'Video frame extraction and analysis (planned).',
                'Audio and voice authenticity analysis (planned).',
                'Detection of potential manipulation (planned).',
                'Forensic visualization and heatmaps (planned).'
            ],
            stack: ['Python', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'AI Applications'],
            links: [
                {
                    label: 'GitHub Profile',
                    url: 'https://github.com/sga20060712-creator',
                    note: 'Project is currently in development; dedicated repository link not yet published.'
                }
            ]
        },
        {
            id: 'humanoid-simulator',
            index: '02',
            track: 'real-world',
            title: '3D Humanoid Robot Training Simulator',
            primaryCategory: 'Robotics & Simulation',
            categories: ['Robotics & Simulation'],
            status: 'Implemented',
            statusType: 'implemented',
            repoUrl: 'https://github.com/sga20060712-creator',
            summary:
                'A manually controlled 3D humanoid robot simulation built with a Python backend and Three.js visualization for interactive joint movement, physics, and object manipulation.',
            overview:
                'An interactive browser and Python-backed robotics simulation environment centered on manual humanoid movement, joint controls, physics, and human-action tracking integration.',
            problem:
                'Testing humanoid posture, joint articulations, and physical object interactions often requires heavy desktop simulation suites before validating control logic.',
            solution:
                'Built a Three.js 3D humanoid visualization connected to a Python-based backend, providing direct manual movement and joint controls alongside physics, gravity, and tracking integration.',
            featuresLabel: 'Core Functionalities',
            features: [
                'Interactive 3D humanoid visualization powered by Three.js.',
                'Manual robot movement and joint-level controls as the primary control interface.',
                'Python-based backend supporting simulation logic.',
                'Physics and gravity simulation for realistic environment behavior.',
                'Object interaction and manipulation within the 3D scene.',
                'Human-action tracking integration.'
            ],
            stack: ['Python', 'Three.js', 'JavaScript', 'Robotics Simulation', 'HTML5', 'CSS3'],
            links: [
                {
                    label: 'GitHub Profile',
                    url: 'https://github.com/sga20060712-creator',
                    note: 'Source repository available via GitHub profile when published.'
                }
            ]
        },
        {
            id: 'ai-doctor-chatbot',
            index: '03',
            track: 'academic',
            title: 'AI Doctor Chatbot',
            primaryCategory: 'AI & Healthcare',
            categories: ['AI & Machine Learning', 'Full-Stack Development'],
            status: 'Implemented',
            statusType: 'implemented',
            repoUrl: 'https://github.com/sga20060712-creator/AI_Doctor-Chatbot',
            summary:
                'Full-stack medical consultation and screening web app built with Flask, SQLite, PyTorch, Scikit-learn, and the Cohere API. Combines specialty-guided health chat with medical image and clinical panel screening.',
            overview:
                'AI Doctor Chatbot (Care Companion) is a session-authenticated Flask and SQLite web application integrating conversational AI health guidance with PyTorch medical imaging and Scikit-learn tabular screening models.',
            problem:
                'Users seeking preliminary health guidance often lack a unified interface that pairs contextual symptom conversations with structured screening for medical scans and clinical lab panels.',
            solution:
                'Connected the Cohere Chat API across 12 clinical consultation specialties with a PyTorch/torchvision imaging classifier and Scikit-learn joblib models for Heart, Kidney, and Liver clinical panels, storing encrypted user accounts and chat history in SQLite.',
            featuresLabel: 'Main Features',
            features: [
                'User registration, login with Werkzeug password hashing, and persistent SQLite chat history (/history).',
                'Specialty-guided conversational AI assistant powered by the Cohere API across 12 medical focus areas.',
                'Medical image screening (/upload) via PyTorch and torchvision across chest X-ray, dermatology, retinal OCT/fundus, breast ultrasound, blood cell, organ CT, and histopathology classes.',
                'Tabular clinical panel screening via Scikit-learn models for Heart, Kidney, and Liver datasets with explicit non-diagnostic screening notices.'
            ],
            stack: ['Python', 'Flask', 'PyTorch', 'torchvision', 'Scikit-learn', 'Cohere API', 'SQLite', 'HTML5', 'CSS3'],
            links: [
                {
                    label: 'GitHub Repository',
                    url: 'https://github.com/sga20060712-creator/AI_Doctor-Chatbot',
                    note: 'Includes app.py, medical_model.py, templates, and trained screening models.'
                }
            ]
        },
        {
            id: 'emergency-connectivity',
            index: '04',
            track: 'academic',
            title: 'Emergency Connectivity',
            primaryCategory: 'Emergency Management',
            categories: ['Full-Stack Development'],
            status: 'Implemented',
            statusType: 'implemented',
            repoUrl: 'https://github.com/sga20060712-creator/emergency-connectivity',
            summary:
                'Public emergency healthcare connectivity web app built with Python, Flask, and SQLite linking patients with hospital services. Tracks Blood, Oxygen, Ambulance, Organs, and ICU resources with request workflows.',
            overview:
                'Emergency Connectivity is a dual-role Flask and SQLite application (hospital.db) designed to connect patients in urgent situations with hospital emergency inventory and dispatch services.',
            problem:
                'During medical emergencies, locating available blood units, oxygen cylinders, ambulances, organ availability, and ICU equipment across separate hospitals causes critical delays.',
            solution:
                'Built a unified SQLite-backed Flask web platform featuring separate user and admin login flows, categorized service availability pages, patient request submission, and administrative inventory management.',
            featuresLabel: 'Main Features',
            features: [
                'Five emergency service modules: Blood, Oxygen, Ambulance, Organs, and ICU equipment.',
                'Separate User (/login, /dashboard) and Admin (/admin_login, /admin/dashboard) authentication and views.',
                'Patient emergency request submission (/request_service) with tracking on /my_requests.',
                'Admin dashboards for managing hospital services, requests, and registered users.'
            ],
            stack: ['Python', 'Flask', 'SQLite', 'HTML5'],
            links: [
                {
                    label: 'GitHub Repository',
                    url: 'https://github.com/sga20060712-creator/emergency-connectivity',
                    note: 'Includes Flask backend (app.py), SQLite database (hospital.db), and HTML templates.'
                }
            ]
        },
        {
            id: 'farmer-queue-system',
            index: '05',
            track: 'academic',
            title: 'Smart Farmer Queue Management System',
            primaryCategory: 'Full-Stack Development',
            categories: ['Full-Stack Development'],
            status: 'Implemented',
            statusType: 'implemented',
            repoUrl: 'https://github.com/sga20060712-creator/Farmer',
            summary:
                'Decoupled two-portal agricultural and civic queue platform built with FastAPI, React, TypeScript, Tailwind CSS, WebSockets, PostgreSQL/SQLite, Redis, and Celery. Provides a zero-login multilingual farmer portal and an officer admin dashboard.',
            overview:
                'Smart Farmer Queue Management System (Farmer) is a multi-portal civic queue platform built around a unified FastAPI backend, a zero-login React Farmer Portal, and a dedicated Officer Admin Portal.',
            problem:
                'Farmers visiting agricultural, ration, market, and land-record offices face long wait times, language barriers, and fragmented manual token tracking.',
            solution:
                'Architected a decoupled two-portal system sharing a FastAPI + SQLAlchemy queue engine with WebSocket channels, Redis/Celery background support, 5-language support (Kannada, Hindi, Tamil, Telugu, English), and Docker Compose setup.',
            featuresLabel: 'Main Features',
            features: [
                'Zero-login Public Farmer Portal generating sequential tokens across 10 independent service queues (Ration, Panchayat, RMC Market, Agriculture, Seeds, Insurance, Land Records, etc.).',
                'Real-time WebSocket queue tracking, public TV Queue Dashboard with TTS voice announcements, and service completion confirmation modal.',
                'Standalone Officer Admin Portal (React + TypeScript) with KPI analytics and counter desk controls (Start, Complete, Extend +5m, No-Show, Cancel).',
                'Docker Compose deployment with FastAPI, PostgreSQL/SQLite, Redis, Celery, and Exotel IVR / WhatsApp webhook stubs.'
            ],
            stack: ['FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'PostgreSQL', 'SQLite', 'Redis', 'Celery', 'Docker'],
            links: [
                {
                    label: 'GitHub Repository',
                    url: 'https://github.com/sga20060712-creator/Farmer',
                    note: 'Monorepo containing FastAPI backend, Farmer frontend, Officer Admin portal, and Docker Compose.'
                }
            ]
        },
        {
            id: 'symptoms-disease-prediction',
            index: '08',
            track: 'academic',
            title: 'Symptoms Disease Prediction',
            primaryCategory: 'AI & Machine Learning',
            categories: ['AI & Machine Learning'],
            status: 'Implemented',
            statusType: 'implemented',
            repoUrl: 'https://github.com/sga20060712-creator/Symptoms_disease_prediction',
            summary:
                'Machine learning web app built with Python, Flask, and an XGBoost Classifier to predict diseases from symptom inputs. Evaluates 131 weighted symptoms across 41 diseases with confidence scores and precautions.',
            overview:
                'Symptoms Disease Prediction is a Flask-served machine learning application using a trained XGBoost classifier (xgboost_disease_model.pkl) and structured symptom/precaution datasets.',
            problem:
                'Translating multi-symptom user inputs into probable disease predictions requires consistent symptom encoding, severity weighting, and clear informational output.',
            solution:
                'Encodes comma-separated symptom inputs against 131 weighted features (symptom_weight.json), runs XGBoost classification with Joblib label decoding across 41 diseases, and renders confidence percentages, disease descriptions, and precautions.',
            featuresLabel: 'Main Features',
            features: [
                'Weighted feature vector encoding across 131 symptoms (symptoms.json and symptom_weight.json).',
                'Disease prediction across 41 classes using XGBoost Classifier and LabelEncoder.',
                'Confidence probability scoring calculated with NumPy and predict_proba.',
                'Matched symptom formatting plus disease descriptions (description.json) and recommended precautions (precaution.json).'
            ],
            stack: ['Python', 'Flask', 'XGBoost', 'Scikit-learn', 'NumPy', 'Joblib', 'HTML5'],
            links: [
                {
                    label: 'GitHub Repository',
                    url: 'https://github.com/sga20060712-creator/Symptoms_disease_prediction',
                    note: 'Includes Flask app.py, XGBoost model artifacts, and symptom/precaution JSON datasets.'
                }
            ]
        },
        {
            id: 'carrom-board-game',
            index: '09',
            track: 'academic',
            title: '3D Carrom Board Game',
            primaryCategory: 'Games & 3D Graphics',
            categories: ['Games & 3D Graphics'],
            status: 'Implemented',
            statusType: 'implemented',
            repoUrl: 'https://github.com/sga20060712-creator/Carrom_board_Game',
            summary:
                '3D Carrom Board Game built in Python with Modern OpenGL, GLSL shaders, GLB 3D models, and a 120 Hz substepped physics engine. Supports Two-Player and AI Opponent modes with full rules and trajectory prediction.',
            overview:
                'A desktop 3D Carrom simulation built in Python using Modern OpenGL 3.3 Core, custom GLSL shaders, procedural .glb assets, a custom rigid-body physics engine, and official Carrom rules.',
            problem:
                'Building an accurate 3D Carrom game requires stable high-frequency circle collisions without tunneling, realistic lighting/shadows, responsive striker aiming, and complete Queen-cover rule enforcement.',
            solution:
                'Implemented a modular architecture spanning OpenGL/GLSL rendering and shadow mapping (engine/, shaders/), a 120 Hz 8-substep physics and raycast engine (physics/), official rules and AI opponent (game/), HUD/menus (ui/), and automated tests (tests/).',
            featuresLabel: 'Main Features',
            features: [
                'Modern OpenGL 3.3 rendering with custom GLSL shaders, PCF 3×3 soft shadows, and pygltflib .glb 3D models.',
                '120 Hz (8 substeps/frame) physics engine with Baumgarte separation, Coulomb friction, pocket capture, and raycast trajectory prediction.',
                'Official Carrom Rules Engine featuring Two-Player and AI Opponent modes, Queen cover, and foul penalties.',
                'Interactive 3D orbit/pan/zoom camera presets, NumPy procedural sound FX, and unit plus 1,000-shot stress tests.'
            ],
            stack: ['Python', 'PyOpenGL', 'GLSL Shaders', 'Pygame-CE', 'NumPy', 'pygltflib', 'Pillow'],
            links: [
                {
                    label: 'GitHub Repository',
                    url: 'https://github.com/sga20060712-creator/Carrom_board_Game',
                    note: 'Includes OpenGL/GLSL engine, physics simulation, AI player, procedural audio, and test suite.'
                }
            ]
        },
        {
            id: 'codealpha-object-detection',
            index: '10',
            track: 'internship',
            showFeaturesOnCard: true,
            title: 'Object Detection and Tracking',
            primaryCategory: 'Internship Project · AI',
            categories: ['AI & Machine Learning', 'Full-Stack Development'],
            status: 'Implemented',
            statusType: 'implemented',
            repoUrl: 'https://github.com/sga20060712-creator/CodeAlpha_Object-Detection-and-Tracking',
            summary:
                'Real-time object detection web application built during the CodeAlpha AI Internship using Python, Flask, YOLOv8 Nano, and OpenCV. Streams annotated bounding-box detections from both live webcam feeds and uploaded video files.',
            overview:
                'Developed for the CodeAlpha AI Internship, this Flask web application runs YOLOv8 Nano (yolov8n.pt) inference via Ultralytics and OpenCV to detect and annotate objects in real time across camera and uploaded video streams.',
            problem:
                'Running object detection over live camera feeds or uploaded video files in a browser requires continuous frame capture, low-latency CPU inference, and multipart MJPEG video streaming.',
            solution:
                'Built a threaded Flask server (app.py) that captures frames via OpenCV, resizes them to 640×480, runs YOLOv8 Nano inference (conf=0.4), and streams JPEG-encoded annotated frames over /camera_feed and /video_feed endpoints.',
            featuresLabel: 'Main Functionalities',
            features: [
                'Live webcam detection stream (/camera_feed) with YOLOv8 bounding-box overlays.',
                'Uploaded video processing (/video_feed) storing files in uploads/ and annotating frames in real time.',
                'Stream stop and temporary uploaded video cleanup endpoint (/stop).',
                'Responsive HTML/CSS frontend with live viewport, loading indicator, and 404/500 error handlers.'
            ],
            stack: ['Python', 'Flask', 'YOLOv8 (Ultralytics)', 'OpenCV', 'HTML5', 'CSS3', 'JavaScript'],
            links: [
                {
                    label: 'GitHub Repository',
                    url: 'https://github.com/sga20060712-creator/CodeAlpha_Object-Detection-and-Tracking',
                    note: 'Contains Flask streaming backend (app.py) and frontend interface (index.html).'
                }
            ]
        },
        {
            id: 'codealpha-language-translator',
            index: '11',
            track: 'internship',
            showFeaturesOnCard: true,
            title: 'Language Translator',
            primaryCategory: 'Internship Project · NLP',
            categories: ['AI & Machine Learning', 'Full-Stack Development'],
            status: 'Implemented',
            statusType: 'implemented',
            repoUrl: 'https://github.com/sga20060712-creator/CodeAlpha_language_translator',
            summary:
                'Multilingual translation web application built during the CodeAlpha AI Internship using Python, Flask, and the MyMemory Translation API. Supports automatic source-language detection, language swapping, copy actions, and Web Speech API playback.',
            overview:
                'Built as part of the CodeAlpha AI Internship, this Flask and JavaScript translation tool provides a responsive browser interface connected to a Python translation proxy endpoint for multi-language text conversion.',
            problem:
                'Users translating text across regional and international languages need quick source auto-detection, bidirectional swapping, clear error handling, and accessible audio playback in one clean workflow.',
            solution:
                'Implemented a Flask backend route (POST /translate) that validates text input and queries the MyMemory Translation API, paired with an interactive frontend supporting 5,000-character limits, keyboard shortcuts, copy-to-clipboard, and browser text-to-speech.',
            featuresLabel: 'Main Functionalities',
            features: [
                'Auto-detect source language and multi-language translation via Flask and MyMemory Translation API.',
                'One-click language swap button, 5,000-character live counter, and Ctrl/Cmd + Enter shortcut.',
                'Output actions including Copy to clipboard with toast feedback and Clear text.',
                'Text-to-speech playback using the browser Web Speech API (speechSynthesis).'
            ],
            stack: ['Python', 'Flask', 'Requests', 'MyMemory API', 'Web Speech API', 'HTML5', 'CSS3', 'JavaScript'],
            links: [
                {
                    label: 'GitHub Repository',
                    url: 'https://github.com/sga20060712-creator/CodeAlpha_language_translator',
                    note: 'Contains Flask API server (app.py) and interactive client UI (index.html).'
                }
            ]
        },
        {
            id: 'codealpha-chat-faq',
            index: '12',
            track: 'internship',
            showFeaturesOnCard: true,
            title: 'Chat FAQ',
            primaryCategory: 'Internship Project · NLP',
            categories: ['AI & Machine Learning'],
            status: 'Implemented',
            statusType: 'implemented',
            repoUrl: 'https://github.com/sga20060712-creator/CodeAlpha_chat_FAQ',
            summary:
                'NLP-based FAQ chatbot built during the CodeAlpha AI Internship using Python, Flask, Scikit-learn, RapidFuzz, and Pandas. Combines TF-IDF cosine similarity and fuzzy string matching over a CSV knowledge base to return confident answers.',
            overview:
                'Created during the CodeAlpha AI Internship, Chat FAQ is a Flask-served NLP chatbot that loads question-answer pairs from faq.csv and matches user queries using hybrid lexical and vector similarity scoring.',
            problem:
                'Static FAQ pages require manual searching, while naive exact keyword matching fails when users phrase questions differently or make minor typos.',
            solution:
                'Implemented a preprocessing pipeline (lowercasing, punctuation stripping, stop-word removal) in app.py, vectorizing questions with Scikit-learn TfidfVectorizer and combining cosine similarity with RapidFuzz fuzz.ratio scoring on POST /chat.',
            featuresLabel: 'Main Functionalities',
            features: [
                'CSV FAQ dataset ingestion via Pandas (faq.csv) with custom stop-word and punctuation preprocessing.',
                'Hybrid NLP matching combining Scikit-learn TF-IDF cosine similarity and RapidFuzz fuzzy ratio scoring.',
                'Confidence-thresholded JSON API (POST /chat) returning best-matched answers or polite fallback responses.',
                'Conversational chat interface (index.html) with auto-scrolling message bubbles and Enter-key send.'
            ],
            stack: ['Python', 'Flask', 'Scikit-learn (TF-IDF)', 'RapidFuzz', 'Pandas', 'HTML5', 'CSS3', 'JavaScript'],
            links: [
                {
                    label: 'GitHub Repository',
                    url: 'https://github.com/sga20060712-creator/CodeAlpha_chat_FAQ',
                    note: 'Contains Flask NLP backend (app.py), faq.csv dataset, and chat UI (index.html).'
                }
            ]
        }
    ];

    const EXPERIENCE = [
        {
            title: 'AI Internship',
            organization: 'CodeAlpha',
            type: 'Internship',
            description:
                'Worked on artificial intelligence and Python-based tasks, applying machine learning and computer vision concepts to practical problem statements.',
            tags: ['Artificial Intelligence', 'Python', 'Machine Learning']
        },
        {
            title: 'Full Stack Development Internship',
            organization: 'Saiket Systems',
            type: 'Internship',
            description:
                'Built and refined full-stack web application components using core frontend and backend development practices.',
            tags: ['Full-Stack Development', 'HTML5', 'CSS3', 'JavaScript']
        },
        {
            title: 'Bharat Unnati AI Fellowship',
            organization: 'Fellowship Program',
            type: 'Fellowship',
            description:
                'Participated in the Bharat Unnati AI Fellowship exploring Agentic AI, Generative AI, and Codex-assisted engineering workflows.',
            tags: ['Agentic AI', 'Generative AI', 'Codex']
        }
    ];

    const ACHIEVEMENTS = [
        {
            title: 'ELEVATE 2026',
            context: 'Representing Malnad College of Engineering',
            description:
                'Represented Malnad College of Engineering at ELEVATE 2026, presenting engineering work and collaborating in a competitive technical forum.',
            tags: ['Malnad College of Engineering', '2026']
        },
        {
            title: 'CyberForge',
            context: 'CyberShield X · Team algorythm',
            description:
                'Participated in CyberForge alongside Team algorythm, collaborating on the CyberShield X project under hackathon constraints.',
            tags: ['CyberShield X', 'Team algorythm']
        },
        {
            title: 'BGS State Level Hackathon',
            context: 'State-Level Hackathon',
            description:
                'Participated in the BGS State Level Hackathon, working on team ideation, technical architecture, and prototype implementation.',
            tags: ['Hackathon', 'Team Engineering']
        },
        {
            title: 'Tata Elxsi TELIPORT Season 4',
            context: 'Tata Elxsi',
            description:
                'Participated in Tata Elxsi TELIPORT Season 4, engaging with industry-defined engineering problem statements.',
            tags: ['Tata Elxsi', 'Season 4']
        },
        {
            title: 'Fund My Crazy 2026',
            context: 'Innovation Challenge',
            description:
                'Participated in Fund My Crazy 2026, presenting an engineering-driven product concept.',
            tags: ['2026', 'Innovation']
        }
    ];

    const SKILL_GROUPS = [
        {
            title: 'Programming Languages',
            tag: 'languages',
            items: ['Python', 'Java', 'JavaScript', 'C', 'C++', 'SQL']
        },
        {
            title: 'Frameworks and Libraries',
            tag: 'frameworks',
            items: ['Flask', 'FastAPI', 'Spring Boot', 'SQLAlchemy', 'React', 'Scikit-learn', 'NumPy']
        },
        {
            title: 'Frontend Development',
            tag: 'frontend',
            items: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS']
        },
        {
            title: 'AI and Engineering',
            tag: 'ai & systems',
            items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'AI Applications', 'Three.js', 'Robotics Simulation']
        },
        {
            title: 'Databases and Tools',
            tag: 'data & tooling',
            wide: true,
            items: ['SQLite', 'PostgreSQL', 'Maven', 'Git and GitHub']
        }
    ];

    const EDUCATION = [
        {
            level: 'Undergraduate',
            degree: 'Computer Science and Engineering',
            institution: 'Malnad College of Engineering, Hassan',
            notes: 'Focused on software engineering, full-stack web development, applied AI, machine learning, and systems building.'
        },
        {
            level: 'Pre-University',
            degree: 'Pre-University Course (PUC)',
            institution: 'Sri Adhichunchanagiri PU College',
            notes: 'Completed pre-university studies building a foundation in mathematics, science, and computing.'
        },
        {
            level: 'Secondary School',
            degree: 'Secondary School Leaving Certificate (SSLC)',
            institution: 'Sri Adhichunchanagiri High School',
            notes: 'Completed secondary school education with core coursework in mathematics and science.'
        }
    ];

    global.PortfolioData = {
        PROFILE,
        PROJECT_CATEGORIES,
        PROJECTS,
        EXPERIENCE,
        ACHIEVEMENTS,
        SKILL_GROUPS,
        EDUCATION
    };
})(window);
