import * as TradingPlans from './models';
import * as Constants from './constants';

// futures, momentumSimple, tradeStationEquity, schwab
export const activeProfileName: string = "schwab";
export const tradingSettings: TradingPlans.TradingSettings = {
    snapMode: false,
    useSingleOrderForEntry: true,
};

const defaultCorePlan = {
    midpointCheck: 0,
    coreTarget: 0,
    coreCount: 5,
    runnerCount: 5,
    runnerTriggerCondition: "",
};
const createDefaultLevelMomentumPlan = (
    planConfigs: TradingPlans.PlanConfigs,
): TradingPlans.LevelMomentumPlan => ({
    planConfigs,
    ...defaultCorePlan,
});

const stock1Configs: TradingPlans.PlanConfigs = {
    requireReversal: true,
    sizingCount: 10,
};
const stock2Configs: TradingPlans.PlanConfigs = {
    requireReversal: true,
    sizingCount: 10,
};

export const stockSelections: string[] = [
    'TTD', 'ORCL'
];

const nvdakeysupport = 150;

const antlevel = 83;
const amdswingsupport = 475;
const amdyhigh = 594;
const amd200ma = 430;
const amdfinaltarget = 400;
const amdpmlow = 451;
const tslago = 414.23;
const tslamidpoint = 423;

const mstrlevel = 80;
const mstrmidlong = 73.6;
const mstrmidshort = 53;

const crwdlevel = 256.73;
const crwdshort = 250;
const crwdmidlong = 284;

const spivot = 29.29;
const sgapfill = 27.66;
const smidshort = 28.47;
const smidlong = 30;

const ttdlongstart = 16.42;
const ttdshortstart = 17.37;
const ttdmidshort = 16.9;

const orcllevel = 100;
export const stocksTradingPlans: TradingPlans.TradingPlans[] = [
    {
        symbol: 'NVDA',
        strongHold: true,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 160 },
            usePremarketKeyLevel: 0,
            watchAreas: [],
            noTradeZones: [],
            singleMomentumKeyLevel: [{ high: nvdakeysupport, low: nvdakeysupport }],
            zoneNearEdge: { zoneIsFar: true, high: 0, low: 0 },
            dualMomentumKeyLevels: [],
            defaultRiskLevels: [],
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.NVDA,
        atr: {
            average: 8.7,
            mutiplier: 1,
            minimumMultipler: 1,
            maxQuantity: -1,
        },
        keyLevels: { zones: [] },
        fixedShares: [50, 100, 200, 300, 400],
        defaultConfigs: stock1Configs,
        tradebooksConfig: {
            level_open_vwap: {
                shortVwapBounceFail: { waitForClose: true },
            },
            open_level_vwap: {
                shortVwapBounceFail: { waitForClose: true },
                longOpenDrive: {},
            },
            vwap_level_open: {
                shortOpenDrive: {},
                longVwapPushdownFail: { waitForClose: true },
            },
            vwap_open_level: {
                longVwapPushdownFail: { waitForClose: true },
            },
        },
        corePlan: `buy the dip to 150.
        1. clear 150 bids and reclaim
        2. 150 bids lift the price
        3. 2 bids reclaim above 150`,
        short: {
            enabled: true,
            entryAreas: [{ high: 170, low: 120 }],
            firstTargetToAdd: TradingPlans.PriceIndicator.PremarketLow,
            finalTargets: [
                { text: "143.73", partialCount: 1, atr: 0, rrr: 0, level: 143.73 },
                { text: "130", partialCount: 1, atr: 0, rrr: 0, level: 130 },
            ],
            gapDownAndGoDownPlan: {
                midpointCheck: 146.86,
                buyersTrappedBelowThisLevel: 170,
                coreTarget: 143.73,
                coreCount: 0,
                runnerCount: 0,
                runnerTriggerCondition: "below pm low",
                planConfigs: stock1Configs,
                resistance: { high: 170, low: 120 },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: 200, low: 125 }],
            firstTargetToAdd: "-1",
            finalTargets: [
                { text: "160", partialCount: 1, atr: 0, rrr: 0, level: 160 },
                { text: "155", partialCount: 1, atr: 0, rrr: 0, level: 155 },
            ],
            gapAndGoPlan: {
                midpointCheck: 152,
                nearPreviousKeyEventLevel: "150",
                coreCount: 0,
                coreTarget: 160,
                runnerCount: 0,
                runnerTriggerCondition: "hold above pm high",
                planConfigs: stock1Configs,
                support: { high: 170, low: 125 },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
    },
    {
        symbol: 'AMD',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 585 },
            usePremarketKeyLevel: 0,
            watchAreas: [],
            noTradeZones: [],
            singleMomentumKeyLevel: [{ high: amdswingsupport, low: amdswingsupport }],
            zoneNearEdge: { zoneIsFar: true, high: 0, low: 0 },
            dualMomentumKeyLevels: [],
            defaultRiskLevels: [],
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.AMD,
        atr: {
            average: 43,
            mutiplier: 1,
            minimumMultipler: 1,
            maxQuantity: -1,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [25, 50, 75, 100],
        defaultConfigs: stock1Configs,
        tradebooksConfig: {
            level_open_vwap: {
                shortVwapBounceFail: { waitForClose: true },
            },
            open_level_vwap: {
                shortVwapBounceFail: { waitForClose: true },
                longOpenDrive: {},
            },
            vwap_level_open: {
                shortOpenDrive: {},
                longVwapPushdownFail: { waitForClose: true },
            },
            vwap_open_level: {
                longVwapPushdownFail: { waitForClose: true },
            },
        },
        corePlan: `468 is the level AMD gap up on NVDA CEO news. now we lost it. 
        buyers will be trapped. short bids breakdown as long as AMD is below 468.
        if AMD reclaim 468, go long when bids below to form. flip short if those bids lose `,
        short: {
            enabled: true,
            entryAreas: [],
            firstTargetToAdd: TradingPlans.PriceIndicator.PremarketLow,
            finalTargets: [
                { text: "pm low", partialCount: 1, atr: 0, rrr: 0, level: amdpmlow },
                { text: "final", partialCount: 1, atr: 0, rrr: 0, level: amdfinaltarget },
            ],
            gapDownAndGoDownPlan: {
                buyersTrappedBelowThisLevel: amdswingsupport,
                midpointCheck: 430,
                coreCount: 0,
                coreTarget: 188,
                runnerCount: 0,
                runnerTriggerCondition: "below vwap",
                planConfigs: stock1Configs,
                resistance: { high: amdswingsupport, low: 456.2 },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
        long: {
            enabled: false,
            entryAreas: [],
            firstTargetToAdd: "-1",
            finalTargets: [
                { text: "yesterday high", partialCount: 1, atr: 0, rrr: 0, level: amdyhigh },
                { text: "500", partialCount: 1, atr: 0, rrr: 0, level: 500 },
            ],
            gapDownAndGoUpPlan: {
                midpointCheck: 585,
                nearAboveSupport: { high: 470, low: amdswingsupport },
                coreCount: 0,
                coreTarget: amdyhigh,
                runnerCount: 0,
                runnerTriggerCondition: "hold above pm high",
                planConfigs: stock1Configs,
                support: { high: 470, low: amdswingsupport },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
    },
    {
        symbol: 'ANT',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 82.7 },
            usePremarketKeyLevel: 0,
            watchAreas: [],
            noTradeZones: [],
            singleMomentumKeyLevel: [{ high: antlevel, low: antlevel }],
            zoneNearEdge: { zoneIsFar: true, high: 0, low: 0 },
            dualMomentumKeyLevels: [],
            defaultRiskLevels: [],
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.ANT,
        atr: {
            average: 10,
            mutiplier: 1,
            minimumMultipler: 1,
            maxQuantity: -1,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [100, 200, 300, 400, 500],
        defaultConfigs: stock1Configs,
        tradebooksConfig: {
            level_open_vwap: {
                shortVwapBounceFail: { waitForClose: true },
            },
            open_level_vwap: {
                shortVwapBounceFail: { waitForClose: true },
                longOpenDrive: {},
            },
            vwap_level_open: {
                shortOpenDrive: {},
                longVwapPushdownFail: { waitForClose: true },
            },
            vwap_open_level: {
                longVwapPushdownFail: { waitForClose: true },
            },
        },
        corePlan: `buy the dip to 83.
        1. 83 bid hold retest
        2. reclaim 2 bids above 83
        3. 83 bid lift the price`,
        short: {
            enabled: false,
            entryAreas: [],
            firstTargetToAdd: "-1",
            finalTargets: [
                { text: "pm low", partialCount: 1, atr: 0, rrr: 0, level: 81.5 },
                { text: "75", partialCount: 1, atr: 0, rrr: 0, level: 75 },
            ],
            /*
            gapDownAndGoDownPlan: {
                nearBelowConsolidationRange: { high: antlevel, low: 80 },
                midpointCheck: 80,
                coreCount: 0,
                coreTarget: 75,
                runnerCount: 0,
                runnerTriggerCondition: "below vwap",
                planConfigs: stock1Configs,
                resistance: { high: antlevel, low: 80 },
            },*/
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
        long: {
            enabled: true,
            entryAreas: [],
            firstTargetToAdd: "-1",
            finalTargets: [
                { text: "90", partialCount: 1, atr: 0, rrr: 0, level: 90 },
                { text: "86", partialCount: 1, atr: 0, rrr: 0, level: 86 },
            ],
            gapAndGoPlan: {
                midpointCheck: 84.5,
                nearPreviousKeyEventLevel: "ipo 83",
                coreCount: 0,
                coreTarget: 86,
                runnerCount: 0,
                runnerTriggerCondition: "hold 83",
                planConfigs: stock1Configs,
                support: { high: 84.5, low: antlevel },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },

    },
    {
        symbol: 'MSTR',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 83 },
            usePremarketKeyLevel: 0,
            watchAreas: [],
            noTradeZones: [],
            singleMomentumKeyLevel: [{ high: mstrlevel, low: mstrlevel }],
            zoneNearEdge: { zoneIsFar: true, high: 0, low: 0 },
            dualMomentumKeyLevels: [],
            defaultRiskLevels: [],
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.MSTR,
        atr: {
            average: 8,
            mutiplier: 1,
            minimumMultipler: 1,
            maxQuantity: -1,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [50, 100, 200, 300, 400],
        defaultConfigs: stock1Configs,
        tradebooksConfig: {
            level_open_vwap: {
                shortVwapBounceFail: { waitForClose: true },
            },
            open_level_vwap: {
                shortVwapBounceFail: { waitForClose: true },
                longOpenDrive: {},
            },
            vwap_level_open: {
                shortOpenDrive: {},
                longVwapPushdownFail: { waitForClose: true },
            },
            vwap_open_level: {
                longVwapPushdownFail: { waitForClose: true },
            },
        },
        corePlan: `momentum short below 70.37. for long, must wait for a retest or use a bid below 70.37`,
        short: {
            enabled: true,
            entryAreas: [{ high: mstrlevel, low: mstrmidshort }],
            firstTargetToAdd: TradingPlans.PriceIndicator.Vwap,
            finalTargets: [
                { text: "65", partialCount: 1, atr: 0, rrr: 0, level: 65 },
                { text: "60", partialCount: 1, atr: 0, rrr: 0, level: 60 },
            ],
            gapDownAndGoDownPlan: {
                buyersTrappedBelowThisLevel: mstrlevel,
                midpointCheck: mstrmidshort,
                coreCount: 0,
                coreTarget: 65,
                runnerCount: 0,
                runnerTriggerCondition: "below vwap",
                planConfigs: stock1Configs,
                resistance: { high: mstrlevel, low: mstrmidshort },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: mstrmidlong, low: mstrlevel }],
            firstTargetToAdd: "-1",
            finalTargets: [
                { text: "74", partialCount: 1, atr: 0, rrr: 0, level: 74 },
                { text: "76", partialCount: 1, atr: 0, rrr: 0, level: 76 },
            ],
            gapDownAndGoUpPlan: {
                midpointCheck: mstrmidlong,
                nearAboveSupport: { high: mstrmidlong, low: mstrlevel },
                coreCount: 0,
                coreTarget: 75,
                runnerCount: 0,
                runnerTriggerCondition: "hold above pm high",
                planConfigs: stock1Configs,
                support: { high: mstrmidlong, low: mstrlevel },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
    },
    {
        symbol: 'CRWD',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 239 },
            usePremarketKeyLevel: 0,
            watchAreas: [],
            noTradeZones: [],
            singleMomentumKeyLevel: [{ high: crwdlevel, low: crwdlevel }],
            zoneNearEdge: { zoneIsFar: true, high: 0, low: 0 },
            dualMomentumKeyLevels: [],
            defaultRiskLevels: [],
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.CRWD,
        atr: {
            average: 14.8,
            mutiplier: 1,
            minimumMultipler: 1,
            maxQuantity: -1,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [25, 50, 75, 100, 200],
        defaultConfigs: stock1Configs,
        tradebooksConfig: {
            level_open_vwap: {
                shortVwapBounceFail: { waitForClose: true },
            },
            open_level_vwap: {
                shortVwapBounceFail: { waitForClose: true },
                longOpenDrive: {},
            },
            vwap_level_open: {
                shortOpenDrive: {},
                longVwapPushdownFail: { waitForClose: true },
            },
            vwap_open_level: {
                longVwapPushdownFail: { waitForClose: true },
            },
        },
        corePlan: `long above 256.73 and short below it. if we open too far above it, skip short due to stop too wide
        long bids hold.`,
        short: {
            enabled: true,
            entryAreas: [{ high: crwdlevel, low: crwdshort }],
            firstTargetToAdd: TradingPlans.PriceIndicator.Vwap,
            finalTargets: [
                { text: "mid point", partialCount: 1, atr: 0, rrr: 0, level: crwdshort },
                { text: "245", partialCount: 1, atr: 0, rrr: 0, level: 245 },
            ],
            gapAndCrapPlan: {
                extendedGapUpInAtr: 1.6,
                midpointCheck: crwdshort,
                coreCount: 0,
                coreTarget: 245,
                runnerCount: 0,
                runnerTriggerCondition: "below vwap",
                planConfigs: stock1Configs,
                resistance: { high: crwdlevel, low: crwdshort },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: crwdmidlong, low: crwdlevel }],
            firstTargetToAdd: "-1",
            finalTargets: [
                { text: "270-272", partialCount: 1, atr: 0, rrr: 0, level: 270 },
                { text: "286", partialCount: 1, atr: 0, rrr: 0, level: 286 },
            ],
            gapAndGoPlan: {
                midpointCheck: crwdmidlong,
                nearAboveConsolidationRange: "above R6",
                coreCount: 0,
                coreTarget: 272,
                runnerCount: 0,
                runnerTriggerCondition: "hold above pm high",
                planConfigs: stock1Configs,
                support: { high: crwdmidlong, low: crwdlevel },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
    },
    {
        symbol: 'TSLA',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 400 },
            usePremarketKeyLevel: 0,
            watchAreas: [],
            noTradeZones: [],
            singleMomentumKeyLevel: [{ high: tslago, low: tslago }],
            zoneNearEdge: { zoneIsFar: true, high: 0, low: 0 },
            dualMomentumKeyLevels: [],
            defaultRiskLevels: [],
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.TSLA,
        atr: {
            average: 20,
            mutiplier: 1,
            minimumMultipler: 1,
            maxQuantity: -1,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [25, 50, 100, 150, 200, 300, 400],
        defaultConfigs: stock1Configs,
        tradebooksConfig: {
            level_open_vwap: {
                shortVwapBounceFail: { waitForClose: true },
            },
            open_level_vwap: {
                shortVwapBounceFail: { waitForClose: true },
                longOpenDrive: {},
            },
            vwap_level_open: {
                shortOpenDrive: {},
                longVwapPushdownFail: { waitForClose: true },
            },
            vwap_open_level: {
                longVwapPushdownFail: { waitForClose: true },
            },
        },
        corePlan: `above 414.23, long only as gap and go, stop using a bid near under 414, slip short if stop out. 
        near below 414.23, short first bid breakdown as a scalp with tight stop. flip long if reclaim bids
        best setup is long/short near 414. otherwise, need a deeper pullback to 400 to set up for a slower long.
        update: TSLA is stronger than SPY during selloff, so long only.`,
        short: {
            enabled: false,
            entryAreas: [],
            firstTargetToAdd: TradingPlans.PriceIndicator.Vwap,
            finalTargets: [
                { text: "407", partialCount: 1, atr: 0, rrr: 0, level: 407 },
                { text: "400", partialCount: 1, atr: 0, rrr: 0, level: 400 },
            ],
            /*
            gapAndCrapPlan: {
                extendedGapUpInAtr: 0.6,
                midpointCheck: 407,
                coreCount: 0,
                coreTarget: 400,
                runnerCount: 0,
                runnerTriggerCondition: "below vwap",
                planConfigs: stock1Configs,
                resistance: { high: tslago, low: 407 },
            },*/
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: tslamidpoint, low: tslago }],
            firstTargetToAdd: "-1",
            finalTargets: [
                { text: "418", partialCount: 1, atr: 0, rrr: 0, level: 418 },
                { text: "425", partialCount: 1, atr: 0, rrr: 0, level: 425 },
            ],
            gapAndGoPlan: {
                midpointCheck: tslamidpoint,
                nearAboveConsolidationRange: "gap level",
                coreCount: 0,
                coreTarget: 430,
                runnerCount: 0,
                runnerTriggerCondition: "hold above pm high",
                planConfigs: stock1Configs,
                support: { high: tslamidpoint, low: tslago },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
    },
    {
        symbol: 'S',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 26.58 },
            usePremarketKeyLevel: 0,
            watchAreas: [],
            noTradeZones: [],
            singleMomentumKeyLevel: [{ high: spivot, low: spivot }],
            zoneNearEdge: { zoneIsFar: true, high: 0, low: 0 },
            dualMomentumKeyLevels: [],
            defaultRiskLevels: [],
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.S,
        atr: {
            average: 1.45,
            mutiplier: 1,
            minimumMultipler: 1,
            maxQuantity: -1,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [250, 500, 1000,],
        defaultConfigs: stock1Configs,
        tradebooksConfig: {
            level_open_vwap: {
                shortVwapBounceFail: { waitForClose: true },
            },
            open_level_vwap: {
                shortVwapBounceFail: { waitForClose: true },
                longOpenDrive: {},
            },
            vwap_level_open: {
                shortOpenDrive: {},
                longVwapPushdownFail: { waitForClose: true },
            },
            vwap_open_level: {
                longVwapPushdownFail: { waitForClose: true },
            },
        },
        corePlan: ``,
        short: {
            enabled: false,
            entryAreas: [{ high: spivot, low: smidshort }],
            firstTargetToAdd: TradingPlans.PriceIndicator.Vwap,
            finalTargets: [
                { text: "gap fill", partialCount: 1, atr: 0, rrr: 0, level: sgapfill },
                { text: "mid short", partialCount: 1, atr: 0, rrr: 0, level: smidshort },
            ],
            gapAndCrapPlan: {
                extendedGapUpInAtr: 1.5,
                midpointCheck: smidlong,
                coreCount: 0,
                coreTarget: sgapfill,
                runnerCount: 0,
                runnerTriggerCondition: "below vwap",
                planConfigs: stock1Configs,
                resistance: { high: spivot, low: smidshort },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: smidlong, low: spivot }],
            firstTargetToAdd: "-1",
            finalTargets: [
                { text: "mid long", partialCount: 1, atr: 0, rrr: 0, level: smidlong },
                { text: "ath", partialCount: 1, atr: 0, rrr: 0, level: 30.76 },
            ],
            gapAndGoPlan: {
                midpointCheck: smidlong,
                nearAboveConsolidationRange: "gap level",
                coreCount: 0,
                coreTarget: 30.76,
                runnerCount: 0,
                runnerTriggerCondition: "hold above pm high",
                planConfigs: stock1Configs,
                support: { high: smidlong, low: spivot },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
    },
    {
        symbol: 'TTD',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 15 },
            usePremarketKeyLevel: 0,
            watchAreas: [],
            noTradeZones: [],
            singleMomentumKeyLevel: [{ high: ttdlongstart, low: ttdlongstart }],
            zoneNearEdge: { zoneIsFar: true, high: 0, low: 0 },
            dualMomentumKeyLevels: [],
            defaultRiskLevels: [],
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.TTD,
        atr: {
            average: 0.8,
            mutiplier: 1,
            minimumMultipler: 1,
            maxQuantity: -1,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [500, 1000, 2000],
        defaultConfigs: stock1Configs,
        tradebooksConfig: {
            level_open_vwap: {
                shortVwapBounceFail: { waitForClose: true },
            },
            open_level_vwap: {
                shortVwapBounceFail: { waitForClose: true },
                longOpenDrive: {},
            },
            vwap_level_open: {
                shortOpenDrive: {},
                longVwapPushdownFail: { waitForClose: true },
            },
            vwap_open_level: {
                longVwapPushdownFail: { waitForClose: true },
            },
        },
        corePlan: `long above 16.42, better to wait for a dip to retest this level.
        short if rejected from 17.39. of short the breakdown of 16.42`,
        short: {
            enabled: true,
            entryAreas: [{ high: ttdshortstart, low: ttdmidshort }, { high: ttdlongstart, low: 10 }],
            firstTargetToAdd: TradingPlans.PriceIndicator.Vwap,
            finalTargets: [
                { text: "407", partialCount: 1, atr: 0, rrr: 0, level: 407 },
                { text: "400", partialCount: 1, atr: 0, rrr: 0, level: 400 },
            ],
            gapAndCrapPlan: {
                extendedGapUpInAtr: 2.6,
                midpointCheck: ttdmidshort,
                coreCount: 0,
                coreTarget: ttdlongstart,
                runnerCount: 0,
                runnerTriggerCondition: "below vwap",
                planConfigs: stock1Configs,
                resistance: { high: ttdlongstart, low: ttdmidshort },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: 18, low: ttdlongstart }],
            firstTargetToAdd: "-1",
            finalTargets: [
                { text: "19", partialCount: 1, atr: 0, rrr: 0, level: 19 },
                { text: "gap fill", partialCount: 1, atr: 0, rrr: 0, level: ttdshortstart },
            ],
            gapAndGoPlan: {
                midpointCheck: 18,
                nearAboveConsolidationRange: "gap level",
                coreCount: 0,
                coreTarget: ttdshortstart,
                runnerCount: 0,
                runnerTriggerCondition: "hold above pm high",
                planConfigs: stock1Configs,
                support: { high: ttdmidshort, low: ttdlongstart },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
    },
    {
        symbol: 'ORCL',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 107 },
            usePremarketKeyLevel: 0,
            watchAreas: [],
            noTradeZones: [],
            singleMomentumKeyLevel: [{ high: orcllevel, low: orcllevel }],
            zoneNearEdge: { zoneIsFar: true, high: 0, low: 0 },
            dualMomentumKeyLevels: [],
            defaultRiskLevels: [],
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.ORCL,
        atr: {
            average: 7.34,
            mutiplier: 1,
            minimumMultipler: 1,
            maxQuantity: -1,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [25, 50, 100, 200, 300],
        defaultConfigs: stock1Configs,
        tradebooksConfig: {
            level_open_vwap: {
                shortVwapBounceFail: { waitForClose: true },
            },
            open_level_vwap: {
                shortVwapBounceFail: { waitForClose: true },
                longOpenDrive: {},
            },
            vwap_level_open: {
                shortOpenDrive: {},
                longVwapPushdownFail: { waitForClose: true },
            },
            vwap_open_level: {
                longVwapPushdownFail: { waitForClose: true },
            },
        },
        corePlan: `long above 16.42, better to wait for a dip to retest this level.
        short if rejected from 17.39. of short the breakdown of 16.42`,
        short: {
            enabled: true,
            entryAreas: [{ high: orcllevel, low: 50 },],
            firstTargetToAdd: TradingPlans.PriceIndicator.Vwap,
            finalTargets: [
                { text: "99", partialCount: 1, atr: 0, rrr: 0, level: 99 },
                { text: "95", partialCount: 1, atr: 0, rrr: 0, level: 95 },
            ],
            gapDownAndGoDownPlan: {
                buyersTrappedBelowThisLevel: orcllevel,
                midpointCheck: 50,
                coreCount: 0,
                coreTarget: 95,
                runnerCount: 0,
                runnerTriggerCondition: "below vwap",
                planConfigs: stock1Configs,
                resistance: { high: orcllevel, low: 50 },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
        long: {
            enabled: false,
            entryAreas: [{ high: 18, low: ttdlongstart }],
            firstTargetToAdd: "-1",
            finalTargets: [
                { text: "19", partialCount: 1, atr: 0, rrr: 0, level: 19 },
                { text: "gap fill", partialCount: 1, atr: 0, rrr: 0, level: ttdshortstart },
            ],
            /*
            gapAndGoPlan: {
                midpointCheck: 18,
                nearAboveConsolidationRange: "gap level",
                coreCount: 0,
                coreTarget: ttdshortstart,
                runnerCount: 0,
                runnerTriggerCondition: "hold above pm high",
                planConfigs: stock1Configs,
                support: { high: ttdmidshort, low: ttdlongstart },
            },*/
            levelMomentumPlan: createDefaultLevelMomentumPlan(stock1Configs),
        },
    },
];
