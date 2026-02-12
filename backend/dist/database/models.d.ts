export declare function initializeDatabase(): Promise<void>;
export declare const Users: {
    getByWallet(wallet: string): Promise<any>;
    create(wallet: string): Promise<any>;
    getOrCreate(wallet: string): Promise<any>;
    updateNFTCount(wallet: string): Promise<any>;
};
export declare const Locations: {
    getAll(): Promise<any[]>;
    getById(id: number): Promise<any>;
    create(data: any): Promise<any>;
};
export declare const UserNFTs: {
    getByWallet(wallet: string): Promise<any[]>;
    getByLocationAndWallet(location_id: number, wallet: string): Promise<any>;
    create(wallet: string, location_id: number, mint_address: string): Promise<any>;
    getAll(): Promise<any[]>;
};
export declare const Votes: {
    getByLocation(location_id: number): Promise<any[]>;
    getByWallet(wallet: string): Promise<any[]>;
    getByWalletAndLocation(wallet: string, location_id: number): Promise<any>;
    create(voter_wallet: string, location_id: number): Promise<any>;
    countByLocation(location_id: number): Promise<number>;
};
export declare const Rankings: {
    getAll(): Promise<any[]>;
    getByLocation(location_id: number): Promise<any>;
    updateRankings(): Promise<void>;
};
export declare const UserRankingsTable: {
    getAll(): Promise<any[]>;
    getByWallet(wallet: string): Promise<any>;
    updateRankings(): Promise<void>;
};
export declare const VerificationLogs: {
    create(data: any): Promise<any>;
    getByWallet(wallet: string): Promise<any[]>;
};
declare const _default: {
    Users: {
        getByWallet(wallet: string): Promise<any>;
        create(wallet: string): Promise<any>;
        getOrCreate(wallet: string): Promise<any>;
        updateNFTCount(wallet: string): Promise<any>;
    };
    Locations: {
        getAll(): Promise<any[]>;
        getById(id: number): Promise<any>;
        create(data: any): Promise<any>;
    };
    UserNFTs: {
        getByWallet(wallet: string): Promise<any[]>;
        getByLocationAndWallet(location_id: number, wallet: string): Promise<any>;
        create(wallet: string, location_id: number, mint_address: string): Promise<any>;
        getAll(): Promise<any[]>;
    };
    Votes: {
        getByLocation(location_id: number): Promise<any[]>;
        getByWallet(wallet: string): Promise<any[]>;
        getByWalletAndLocation(wallet: string, location_id: number): Promise<any>;
        create(voter_wallet: string, location_id: number): Promise<any>;
        countByLocation(location_id: number): Promise<number>;
    };
    Rankings: {
        getAll(): Promise<any[]>;
        getByLocation(location_id: number): Promise<any>;
        updateRankings(): Promise<void>;
    };
    UserRankingsTable: {
        getAll(): Promise<any[]>;
        getByWallet(wallet: string): Promise<any>;
        updateRankings(): Promise<void>;
    };
    VerificationLogs: {
        create(data: any): Promise<any>;
        getByWallet(wallet: string): Promise<any[]>;
    };
};
export default _default;
//# sourceMappingURL=models.d.ts.map