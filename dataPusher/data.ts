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
};
const createDefaultLevelMomentumPlan = (): TradingPlans.LevelMomentumPlan => ({
    ...defaultCorePlan,
});

export const stockSelections: string[] = [
    'MP', 'ANT'
];

const nvdas6 = 135.13;
const antlevel = 155.99;
const amdswingsupport = 475;
const amdyhigh = 594;
const amd200ma = 430;
const amdfinaltarget = 400;
const amdpmlow = 451;
const tslasupport = 357.64;
const tslamidpoint = 370;

const mstrlevel = 80;
const mstrmidlong = 73.6;
const mstrmidshort = 53;

const crwdlevel = 256.73;
const crwdshort = 250;
const crwdmidlong = 284;

const vktxlevel = 30.65;
const mulevel = 764.38;
const mpyhigh = 42.44;

const metalongstart = 659;
const metashortstart = 681;
const metamiddle = 670;

const orcllevel = 104.59;
const googleLong = 290;

export const stocksTradingPlans: TradingPlans.TradingPlans[] = [
    {
        symbol: 'NVDA',
        strongHold: true,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 141 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.NVDA,
        atr: {
            average: 9,
        },
        keyLevels: { zones: [] },
        fixedShares: [],
        corePlan: `Entry: short the bids breakdown near 124.5
• Target: premarket low 122.78, then 30% to 120`,
        short: {
            enabled: true,
            entryAreas: [{ high: nvdas6, low: 130 }],
            structuralTargets: [

            ],
            gapDownAndGoDownPlan: {
                midpointCheck: 123,
                buyersTrappedBelowThisLevel: 141,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: false,
            entryAreas: [{ high: 200, low: 125 }],
            structuralTargets: [
                { text: "160", partialCount: 1, atr: 0, rrr: 0, level: 160 },
                { text: "155", partialCount: 1, atr: 0, rrr: 0, level: 155 },
            ],
            /*
            gapAndGoPlan: {
                midpointCheck: 152,
                nearPreviousKeyEventLevel: "150",
            },*/
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'AMD',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 585 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.AMD,
        atr: {
            average: 43,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `468 is the level AMD gap up on NVDA CEO news. now we lost it. 
        buyers will be trapped. short bids breakdown as long as AMD is below 468.
        if AMD reclaim 468, go long when bids below to form. flip short if those bids lose `,
        short: {
            enabled: true,
            entryAreas: [],
            structuralTargets: [
                { text: "pm low", partialCount: 1, atr: 0, rrr: 0, level: amdpmlow },
                { text: "final", partialCount: 1, atr: 0, rrr: 0, level: amdfinaltarget },
            ],
            gapDownAndGoDownPlan: {
                buyersTrappedBelowThisLevel: amdswingsupport,
                midpointCheck: 430,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: false,
            entryAreas: [],
            structuralTargets: [
                { text: "yesterday high", partialCount: 1, atr: 0, rrr: 0, level: amdyhigh },
                { text: "500", partialCount: 1, atr: 0, rrr: 0, level: 500 },
            ],
            gapDownAndGoUpPlan: {
                midpointCheck: 585,
                nearAboveSupport: { high: 470, low: amdswingsupport },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'ANT',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: antlevel },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.ANT,
        atr: {
            average: 11.72,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `**ANT — First session in the Nasdaq-100**

🔴 **Short below $155.99**
• Thesis: Stock was in buy mode leading into the Nasdaq-100 inclusion — buy the rumor, expect sell the news today
• Entry: Short Bids Breakdown while below yesterday's high $155.99
• Stop: the high before the bids breakdown
• If choppy: hold with the original stop
• Target: $150 premarket low; if that's lost, $145 `,
        short: {
            enabled: true,
            entryAreas: [{ high: antlevel, low: 80 }],
            structuralTargets: [

            ],

            gapAndCrapPlan: {
                nearBelowPreviousEventKeyLevel: "sell the news",
                midpointCheck: 80,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: false,
            entryAreas: [],
            structuralTargets: [
                { text: "90", partialCount: 1, atr: 0, rrr: 0, level: 90 },
                { text: "86", partialCount: 1, atr: 0, rrr: 0, level: 86 },
            ],
            gapAndGoPlan: {
                midpointCheck: 84.5,
                nearPreviousKeyEventLevel: "ipo 83",
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },

    },
    {
        symbol: 'MSTR',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 83 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.MSTR,
        atr: {
            average: 8,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `momentum short below 70.37. for long, must wait for a retest or use a bid below 70.37`,
        short: {
            enabled: true,
            entryAreas: [{ high: mstrlevel, low: mstrmidshort }],
            structuralTargets: [
                { text: "65", partialCount: 1, atr: 0, rrr: 0, level: 65 },
                { text: "60", partialCount: 1, atr: 0, rrr: 0, level: 60 },
            ],
            gapDownAndGoDownPlan: {
                buyersTrappedBelowThisLevel: mstrlevel,
                midpointCheck: mstrmidshort,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: mstrmidlong, low: mstrlevel }],
            structuralTargets: [
                { text: "74", partialCount: 1, atr: 0, rrr: 0, level: 74 },
                { text: "76", partialCount: 1, atr: 0, rrr: 0, level: 76 },
            ],
            gapDownAndGoUpPlan: {
                midpointCheck: mstrmidlong,
                nearAboveSupport: { high: mstrmidlong, low: mstrlevel },
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'CRWD',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 239 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.CRWD,
        atr: {
            average: 14.8,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `long above 256.73 and short below it. if we open too far above it, skip short due to stop too wide
        long bids hold.`,
        short: {
            enabled: true,
            entryAreas: [{ high: crwdlevel, low: crwdshort }],
            structuralTargets: [
                { text: "mid point", partialCount: 1, atr: 0, rrr: 0, level: crwdshort },
                { text: "245", partialCount: 1, atr: 0, rrr: 0, level: 245 },
            ],
            gapAndCrapPlan: {
                extendedGapUpInAtr: 1.6,
                midpointCheck: crwdshort,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: crwdmidlong, low: crwdlevel }],
            structuralTargets: [
                { text: "270-272", partialCount: 1, atr: 0, rrr: 0, level: 270 },
                { text: "286", partialCount: 1, atr: 0, rrr: 0, level: 286 },
            ],
            gapAndGoPlan: {
                midpointCheck: crwdmidlong,
                nearAboveConsolidationRange: "above R6",
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'TSLA',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 368 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.TSLA,
        atr: {
            average: 20,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `buyers defended 11/25 low yesterday, today it gapped down on downgrade. i will short if it breakdown yesterday low 357.64. Entry on bids breakdown near 357.64. Stop is reclaim the bid 
        before entry bid. target is 50% at 343-340. `,
        short: {
            enabled: true,
            entryAreas: [{ high: tslasupport, low: 348 }],
            structuralTargets: [
                { text: "343", partialCount: 4, atr: 0, rrr: 0, level: 343 },
                { text: "340", partialCount: 1, atr: 0, rrr: 0, level: 340 },
            ],
            gapDownAndGoDownPlan: {
                buyersTrappedBelowThisLevel: tslasupport,
                midpointCheck: 348,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: false,
            entryAreas: [{ high: 380, low: tslasupport }],
            structuralTargets: [
                { text: "370", partialCount: 1, atr: 0, rrr: 0, level: tslamidpoint },
                { text: "380", partialCount: 3, atr: 0, rrr: 0, level: 380 },
            ],
            /*
            gapAndGoPlan: {
                midpointCheck: tslamidpoint,
                nearAboveConsolidationRange: "market double bottom low ",
            },*/
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'MP',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 40.83 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.MP,
        atr: {
            average: 2.8,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `gap up and faded, if lose yesterday high 318.05, its gain all gone for a new short.
        short bids breakdown below 318.05`,
        short: {
            enabled: false,
            entryAreas: [],
            structuralTargets: [

            ],
            /*
            gapDownAndGoDownPlan: {
                buyersTrappedBelowThisLevel: vktxlevel,
                midpointCheck: 22,
            },*/
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: 47.38, low: mpyhigh }],
            structuralTargets: [

            ],
            gapAndGoPlan: {
                midpointCheck: 45,
                nearAboveConsolidationRange: "32-42",
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'GOOGL',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 282 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.MU,
        atr: {
            average: 10,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `MU has been strong last 2 days possible due to the buy back program, i will long the first bids step up. above previous days low. `,
        short: {
            enabled: false,
            entryAreas: [{ high: mulevel, low: 700 }],
            structuralTargets: [

            ],
            /*
            gapDownAndGoDownPlan: {
                buyersTrappedBelowThisLevel: mulevel,
                midpointCheck: 796,
            },*/
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: true,
            entryAreas: [{ low: googleLong, high: 295 }],
            structuralTargets: [

            ],
            gapAndGoPlan: {
                midpointCheck: 290,
                nearAboveConsolidationRange: "gap level",
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'MU',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 800 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.MU,
        atr: {
            average: 63,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `MU has been strong last 2 days possible due to the buy back program, i will long the first bids step up. above previous days low. `,
        short: {
            enabled: true,
            entryAreas: [{ high: mulevel, low: 700 }],
            structuralTargets: [

            ],
            gapDownAndGoDownPlan: {
                buyersTrappedBelowThisLevel: mulevel,
                midpointCheck: 796,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: 900, low: mulevel }],
            structuralTargets: [

            ],
            gapDownAndGoUpPlan: {
                midpointCheck: 900,
                nearAboveKeyEventLevel: mulevel,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'META',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 650 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.META,
        atr: {
            average: 25,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `META will gap up above yesterday high and 50 day moving average. It previously sold off from earnings quickly from 681. So I expect it can run fast from 660 to 680. 
        Long plan is wait for a pullback to 659 and long when bids near 659 hold or step up. target last 30% at 680 and keep 10% to 688 for a gap fill.
        If it doesn't pull back and directly run to 680, I will short a quick reversal from 681 on an offer rejection or small bid breakdown near 681.`,
        short: {
            enabled: true,
            entryAreas: [{ high: metashortstart, low: metamiddle }],
            structuralTargets: [

            ],
            gapAndCrapPlan: {
                extendedGapUpInAtr: 1,
                midpointCheck: metamiddle,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: metamiddle, low: metalongstart }],
            structuralTargets: [
                { text: "680", partialCount: 3, atr: 0, rrr: 0, level: 680 },
                { text: "688", partialCount: 1, atr: 0, rrr: 0, level: 688 },
            ],
            gapAndGoPlan: {
                midpointCheck: metamiddle,
                nearAboveConsolidationRange: "above yesterday high and 50 moving average",
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'ORCL',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 98 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.ORCL,
        atr: {
            average: 6.73,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `use 104.59 gap as the key level, long above it and short below it.
        use a bid near 104.59 to long when bid holds the price or short when that bid breakdown 
        look for a $5 move in either direction for 30%`,
        short: {
            enabled: true,
            entryAreas: [{ high: orcllevel, low: 50 },],
            structuralTargets: [
                { text: "$5", partialCount: 3, atr: 0, rrr: 0, level: 100 },
            ],
            gapAndCrapPlan: {
                extendedGapUpInAtr: 1,
                midpointCheck: 50,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: 110, low: orcllevel }],
            structuralTargets: [
                { text: "110", partialCount: 3, atr: 0, rrr: 0, level: 110 },
            ],
            gapAndGoPlan: {
                nearPreviousKeyEventLevel: "gap level",
                midpointCheck: 108,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
    {
        symbol: 'MRNA',
        strongHold: false,
        bookmapPatternsToMonitor: [],
        analysis: {
            gap: { pdc: 220 },
            waitForBidRetest: "no",
            waitForOfferRetest: "no",
        },
        vwapCorrection: { open: 0, volumeSum: 0, tradingSum: 0 },
        marketCapInMillions: Constants.marketCaps.DELL,
        atr: {
            average: 10,
        },
        keyLevels: { zones: [], otherLevels: [] },
        fixedShares: [],
        corePlan: `long above 16.42, better to wait for a dip to retest this level.
        short if rejected from 17.39. of short the breakdown of 16.42`,
        short: {
            enabled: true,
            entryAreas: [{ high: 271.39, low: 245 },],
            structuralTargets: [
                { text: "261", partialCount: 1, atr: 0, rrr: 0, level: 261 },
            ],
            gapAndCrapPlan: {
                nearBelowPreviousEventKeyLevel: "271.39",
                midpointCheck: 245,
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
        long: {
            enabled: true,
            entryAreas: [{ high: 300, low: 271.39 }],
            structuralTargets: [
                { text: "280", partialCount: 1, atr: 0, rrr: 0, level: 280 },
            ],

            gapAndGoPlan: {
                midpointCheck: 300,
                nearAboveConsolidationRange: "gap level",
            },
            levelMomentumPlan: createDefaultLevelMomentumPlan(),
        },
    },
];
