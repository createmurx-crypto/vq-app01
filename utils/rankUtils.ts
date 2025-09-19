import React from 'react';
import type { Rank } from '../types';

// FIX: Converted JSX to React.createElement to support .ts file extension
const EcoSproutIcon: Rank['icon'] = (props) => (
  React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" })
  )
);

// FIX: Converted JSX to React.createElement to support .ts file extension
const MindfulConsumerIcon: Rank['icon'] = (props) => (
  React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c.51 0 .962-.328 1.09-.832l-2.46-7.382c-.128-.383-.51-.643-.923-.643H6.5z" })
  )
);

// FIX: Converted JSX to React.createElement to support .ts file extension
const GreenGuardianIcon: Rank['icon'] = (props) => (
  React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008H12v-.008z" })
  )
);

// FIX: Converted JSX to React.createElement to support .ts file extension
const SustainabilityStarIcon: Rank['icon'] = (props) => (
  React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" })
  )
);

// FIX: Converted JSX to React.createElement to support .ts file extension
const EcoChampionIcon: Rank['icon'] = (props) => (
 React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
  React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M16.5 18.75h-9a9 9 0 119 0zM16.5 18.75a9 9 0 00-9 0m9 0a9 9 0 01-9 0m0 0V9.356c0-1.033.425-2.02.13-2.922-.323-1.205.223-2.454 1.25-3.221 1.028-.766 2.387-1.028 3.618-.688 1.23.34 2.226 1.274 2.723 2.464.498 1.19.42 2.5.12 3.622-.3 1.121.255 2.282.9 3.155.645.873 1.613 1.455 2.686 1.657" })
)
);

export const ranks: Rank[] = [
    { name: 'Eco-Sprout', points: 0, icon: EcoSproutIcon, description: 'Beginning your green journey!' },
    { name: 'Mindful Consumer', points: 2500, icon: MindfulConsumerIcon, description: 'Making conscious choices.' },
    { name: 'Green Guardian', points: 7500, icon: GreenGuardianIcon, description: 'Protecting the planet.' },
    { name: 'Sustainability Star', points: 15000, icon: SustainabilityStarIcon, description: 'A true inspiration for others.' },
    { name: 'Eco-Champion', points: 30000, icon: EcoChampionIcon, description: 'A master of sustainable living.' },
].sort((a, b) => a.points - b.points); // Ensure ranks are sorted by points

export const getCurrentRankInfo = (userPoints: number) => {
    let currentRank = ranks[0];
    for (let i = ranks.length - 1; i >= 0; i--) {
        if (userPoints >= ranks[i].points) {
            currentRank = ranks[i];
            break;
        }
    }
    
    const currentRankIndex = ranks.findIndex(r => r.name === currentRank.name);
    const nextRank = currentRankIndex < ranks.length - 1 ? ranks[currentRankIndex + 1] : null;

    let progress = 100;
    if (nextRank) {
        const pointsInTier = nextRank.points - currentRank.points;
        const userPointsInTier = userPoints - currentRank.points;
        progress = (userPointsInTier / pointsInTier) * 100;
    }

    return {
        currentRank,
        nextRank,
        progress,
    };
};