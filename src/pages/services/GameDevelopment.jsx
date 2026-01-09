import React from 'react';
import ServiceLayout from '../../components/ServiceLayout';

const GameDevelopment = () => {
    const content = {
        title: "Game Development",
        description: "Creating immersive, engaging, and high-performance games for mobile, PC, and web. We blend creativity with technical expertise to bring extraordinary worlds to life.",
        heroImage: "https://images.unsplash.com/photo-1556438050-9bbc43c84cf6?q=80&w=2070&auto=format&fit=crop",
        offerings: [
            {
                title: "Mobile Game Development",
                description: "Addictive casual and hyper-casual games optimized for touchscreens and mobile performance.",
                image: "https://images.unsplash.com/photo-1551650992-ee4fd47df41f?q=80&w=2070&auto=format&fit=crop"
            },
            {
                title: "2D & 3D Game Design",
                description: "Stunning art styles and modeling, from pixel art to realistic 3D environments.",
                image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=1931&auto=format&fit=crop"
            },
            {
                title: "AR/VR Experiences",
                description: "Next-level immersion using Augmented and Virtual Reality technologies.",
                image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2078&auto=format&fit=crop"
            },
            {
                title: "Game Porting",
                description: "Bringing your existing titles to new platforms like web, console, or mobile.",
                image: "https://images.unsplash.com/photo-1592155931584-901ac1576d98?q=80&w=2070&auto=format&fit=crop"
            }
        ],
        process: [
            {
                title: "Pre-Production",
                description: "Concept art, storyboarding, and game mechanics design documentation.",
                image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
            },
            {
                title: "Production",
                description: "Asset creation, coding core mechanics, and level design.",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
            },
            {
                title: "Testing & Balancing",
                description: "Playtesting to refine difficulty curves, controls, and fix bugs.",
                image: "https://images.unsplash.com/photo-1538388149542-5e24932d11a8?q=80&w=1974&auto=format&fit=crop"
            },
            {
                title: "Launch & Live Ops",
                description: "Release marketing support and post-launch content updates.",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
            }
        ],
        technologies: [
            "Unity", "Unreal Engine", "C#", "C++", "WebGL", "Blender", "Photon", "Construct 3"
        ],
        useCases: [
            {
                title: "Educational Games",
                description: "Gamified learning experiences to improve engagement and retention.",
                image: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?q=80&w=2074&auto=format&fit=crop"
            },
            {
                title: "Marketing Advergames",
                description: "Branded mini-games to increase customer interaction and brand awareness.",
                image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format&fit=crop"
            },
            {
                title: "Simulation Training",
                description: "Realistic scenarios for training employees in safety or technical skills.",
                image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop"
            },
            {
                title: "Indie Titles",
                description: "Original IP development for distribution on Steam or App Stores.",
                image: "https://images.unsplash.com/photo-1614294148960-9aa740632a87?q=80&w=2070&auto=format&fit=crop"
            }
        ]
    };

    return <ServiceLayout {...content} />;
};

export default GameDevelopment;
