export type Hacker = {
    id: string;
    ip: string;
    countryName: string;
    regionName: string;
    city: string;
};

export type NewHacker = Omit<Hacker, 'id'>;