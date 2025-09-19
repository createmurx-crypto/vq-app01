import type { VQRecord } from '../types';

// NOTE: This is an insecure client-side authentication for demo purposes.
// In a real application, use a proper backend with secure authentication.

const USERS_KEY = 'vq_users';
const VQ_DATA_KEY = 'vq_data';
const CURRENT_USER_KEY = 'vq_currentUser';

interface User {
    username: string;
    password: string; 
}

interface ChallengeStatus {
    weekId: string; // e.g., "2024-W28"
    completed: boolean;
}

interface VQUserData {
    records: VQRecord[];
    points: number;
    challengeStatus?: ChallengeStatus;
    lastCalculationDate?: string; // YYYY-MM-DD
}

// Initialize storage if it doesn't exist
const initializeStorage = () => {
    if (!localStorage.getItem(USERS_KEY)) {
        localStorage.setItem(USERS_KEY, JSON.stringify([]));
    }
    if (!localStorage.getItem(VQ_DATA_KEY)) {
        localStorage.setItem(VQ_DATA_KEY, JSON.stringify({}));
    }
};

initializeStorage();

export const authService = {
    signup: (username: string, password: string): Promise<string> => {
        return new Promise((resolve, reject) => {
            setTimeout(() => { // Simulate network latency
                const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
                if (users.some(u => u.username === username)) {
                    return reject(new Error('Username already exists.'));
                }
                users.push({ username, password });
                localStorage.setItem(USERS_KEY, JSON.stringify(users));
                
                const vqData = JSON.parse(localStorage.getItem(VQ_DATA_KEY) || '{}');
                vqData[username] = { records: [], points: 0, challengeStatus: undefined, lastCalculationDate: undefined };
                localStorage.setItem(VQ_DATA_KEY, JSON.stringify(vqData));

                resolve(username);
            }, 500);
        });
    },

    login: (username: string, password: string): Promise<string> => {
         return new Promise((resolve, reject) => {
            setTimeout(() => { // Simulate network latency
                const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
                const user = users.find(u => u.username === username && u.password === password);
                if (user) {
                    localStorage.setItem(CURRENT_USER_KEY, username);
                    resolve(username);
                } else {
                    reject(new Error('Invalid username or password.'));
                }
            }, 500);
        });
    },

    logout: (): void => {
        localStorage.removeItem(CURRENT_USER_KEY);
    },

    getCurrentUser: (): string | null => {
        return localStorage.getItem(CURRENT_USER_KEY);
    },

    getVQData: (username: string): VQUserData => {
        const vqData = JSON.parse(localStorage.getItem(VQ_DATA_KEY) || '{}');
        return vqData[username] || { records: [], points: 0, challengeStatus: undefined, lastCalculationDate: undefined };
    },

    saveVQData: (username: string, data: VQUserData): void => {
        const vqData = JSON.parse(localStorage.getItem(VQ_DATA_KEY) || '{}');
        vqData[username] = data;
        localStorage.setItem(VQ_DATA_KEY, JSON.stringify(vqData));
    },

    getLeaderboardData: (): { username: string, points: number }[] => {
        const vqData = JSON.parse(localStorage.getItem(VQ_DATA_KEY) || '{}');
        const leaderboard = Object.keys(vqData).map(username => ({
            username,
            points: vqData[username].points || 0
        }));
        return leaderboard.sort((a, b) => b.points - a.points);
    }
};