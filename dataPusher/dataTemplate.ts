import * as TradingPlans from './models';
import * as Constants from './constants';

// futures, momentumSimple, tradeStationEquity, schwab
export const activeProfileName: string = "schwab";
export const tradingSettings: TradingPlans.TradingSettings = {
    snapMode: false,
    useSingleOrderForEntry: true,
};

const defaultLevelMomentumPlan = {
    midpointCheck: 0,
};
const createDefaultLevelMomentumPlan = (): TradingPlans.LevelMomentumPlan => ({
    ...defaultLevelMomentumPlan,
});

export const stockSelections: string[] = [
    'stock1',
    'stock2',
];

export const stocksTradingPlans: TradingPlans.TradingPlans[] = [
    {
        symbol: 'stock1',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 0 },
            waitForBidRetest: "warning",
            waitForOfferRetest: "warning",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: 0,
        atr: {
            average: 0,
        },
        keyLevels: { zones: [] },
        fixedShares: [50, 100],
        corePlan: "",
        short: {
            enabled: true,
            entryAreas: [],
            structuralTargets: [],
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: true,
            entryAreas: [],
            structuralTargets: [],
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'stock2',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 0 },
            waitForBidRetest: "warning",
            waitForOfferRetest: "warning",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: 0,
        atr: {
            average: 0,
        },
        keyLevels: { zones: [] },
        fixedShares: [50, 100],
        corePlan: "",
        short: {
            enabled: true,
            entryAreas: [],
            structuralTargets: [],
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: true,
            entryAreas: [],
            structuralTargets: [],
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
];
