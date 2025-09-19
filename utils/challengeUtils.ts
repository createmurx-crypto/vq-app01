import React from 'react';
import type { Challenge } from '../types';

// Define some icons for challenges
// FIX: Converted JSX to React.createElement to support .ts file extension
const NoPlasticIcon: Challenge['icon'] = (props) => (
    React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
        React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" })
    )
);
// FIX: Converted JSX to React.createElement to support .ts file extension
const VeggieMealIcon: Challenge['icon'] = (props) => (
    React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
        React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.362-3.797z" }),
        React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.362 5.214C14.247 4.15 12.7 3.5 11.038 3.5c-2.892 0-5.4 1.63-6.68 4.015M12 21v-2.325" })
    )
);
// FIX: Converted JSX to React.createElement to support .ts file extension
const LocalShopIcon: Challenge['icon'] = (props) => (
    React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
        React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h2.64m-13.5 0L12 14.25m-2.64 0L6.75 21m-4.5 0h2.25" })
    )
);
// FIX: Converted JSX to React.createElement to support .ts file extension
const EnergySaverIcon: Challenge['icon'] = (props) => (
    React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
        React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" })
    )
);

const challenges: Challenge[] = [
    {
        id: 'no-plastic-day',
        title: 'Zero Single-Use Plastic Day',
        description: 'Go a full day without using any single-use plastic items like bottles, bags, or cutlery.',
        points: 500,
        icon: NoPlasticIcon,
    },
    {
        id: 'veggie-meal',
        title: 'Try a New Veggie Recipe',
        description: 'Cook a new vegetarian or vegan meal. It\'s good for you and the planet!',
        points: 350,
        icon: VeggieMealIcon,
    },
    {
        id: 'shop-local',
        title: 'Shop at a Local Business',
        description: 'Support your community and reduce your carbon footprint by buying something from a local shop.',
        points: 400,
        icon: LocalShopIcon,
    },
    {
        id: 'energy-hour',
        title: 'Energy Saver Hour',
        description: 'Unplug all non-essential electronics for one hour to conserve energy.',
        points: 300,
        icon: EnergySaverIcon,
    },
];

// Helper to get the week number of the year
const getWeekNumber = (d: Date): number => {
    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    // @ts-ignore
    const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return weekNo;
};

export const getWeekId = (d: Date): string => {
    return `${d.getUTCFullYear()}-W${getWeekNumber(d)}`;
};

export const getWeeklyChallenge = (): Challenge => {
    const today = new Date();
    const weekNumber = getWeekNumber(today);
    const challengeIndex = weekNumber % challenges.length;
    return challenges[challengeIndex];
};