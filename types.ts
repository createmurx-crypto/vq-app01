export interface VQInput {
  shopping: number;
  foodWaste: number;
  energyUsage: 'low' | 'medium' | 'high';
  transportation: 'walk_bike' | 'public' | 'car';
  recycling: number;
}

export interface VQRecord {
  month: string;
  vq: number;
}

export interface Rank {
    name: string;
    points: number;
    icon: (props: React.SVGProps<SVGSVGElement>) => JSX.Element;
    description: string;
}

export interface Challenge {
    id: string;
    title: string;
    description: string;
    points: number;
    icon: (props: React.SVGProps<SVGSVGElement>) => JSX.Element;
}
