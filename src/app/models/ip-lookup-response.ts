export type IpLookupResponse = {
    ip: string;
    country_name: string | null;
    region_name: string | null;
    city: string | null;
};
export type IpLookupError = {
        success: false;
        error: {
        code: number;
        type: string;
        info: string;
    };
};