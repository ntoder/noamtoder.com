// progress.js — XP, levels, achievements, daily challenge and the name filter.
// Pure functions (no Firebase), so any page can use them.
import { GAMES } from "./games.js";

// ---------- Score targets per game (used by daily challenges & achievements) ----------
// easy = a fair daily goal, hard = an achievement for really good players
export const TARGETS = {
    noametry:     { easy: 15,   hard: 60,    unit: "points" },
    spaceshooter: { easy: 800,  hard: 5000,  unit: "points" },
    game2048:     { easy: 1500, hard: 10000, unit: "points" },
    breakout:     { easy: 400,  hard: 2500,  unit: "points" },
    memory:       { easy: 400,  hard: 700,   unit: "points" },
    subwaysurfer: { easy: 250,  hard: 1500,  unit: "points" },
    dinogame:     { easy: 300,  hard: 1500,  unit: "points" },
    flappybird:   { easy: 5,    hard: 30,    unit: "pipes" },
    snake:        { easy: 100,  hard: 500,   unit: "points" },
    pacman:       { easy: 500,  hard: 2500,  unit: "points" },
    tetris:       { easy: 400,  hard: 4000,  unit: "points" },
    mario:        { easy: 1000, hard: 5000,  unit: "points" },
    bubblebobble: { easy: 1000, hard: 5000,  unit: "points" },
    motorracing:  { easy: 300,  hard: 1500,  unit: "points" },
    soccer:       { easy: 2,    hard: 6,     unit: "goals" },
    paddlebattle: { easy: 300,  hard: 1200,  unit: "points" },
    fourinarow:   { easy: 1,    hard: 5,     unit: "wins in a row" },
    minefinder:   { easy: 300,  hard: 2500,  unit: "points" },
    molemash:     { easy: 300,  hard: 1200,  unit: "points" },
    colorecho:    { easy: 6,    hard: 15,    unit: "rounds" },
    stacktower:   { easy: 15,   hard: 50,    unit: "blocks" },
    spacerocks:   { easy: 2000, hard: 10000, unit: "points" },
    mathblitz:    { easy: 300,  hard: 1500,  unit: "points" },
    typingrain:   { easy: 400,  hard: 2500,  unit: "points" },
    penalty:      { easy: 300,  hard: 1200,  unit: "points" },
    keepyuppy:    { easy: 15,   hard: 80,    unit: "points" },
    minigolf:     { easy: 1500, hard: 3500,  unit: "points" },
    bowling:      { easy: 80,   hard: 180,   unit: "points" },
    tennis:       { easy: 100,  hard: 500,   unit: "points" },
    airhockey:    { easy: 300,  hard: 1200,  unit: "points" },
    hoopshot:     { easy: 15,   hard: 60,    unit: "points" },
    gemswap:      { easy: 800,  hard: 3000,  unit: "points" },
    skyclimber:   { easy: 300,  hard: 2000,  unit: "points" },
    fruitslash:   { easy: 150,  hard: 600,   unit: "points" },
    headerhero:   { easy: 300,  hard: 1200,  unit: "points" },
    fiveaside:    { easy: 200,  hard: 800,   unit: "points" },
    football:     { easy: 300,  hard: 900,   unit: "points" },
    pool:         { easy: 300,  hard: 1300,  unit: "points" },
    bubblepop:    { easy: 800,  hard: 4000,  unit: "points" },
    blockfit:     { easy: 300,  hard: 1500,  unit: "points" },
    fruitmerge:   { easy: 600,  hard: 2500,  unit: "points" },
    snakearena:   { easy: 800,  hard: 3000,  unit: "points" },
    roadhopper:   { easy: 30,   hard: 120,   unit: "hops" },
    hillrider:    { easy: 300,  hard: 1500,  unit: "m" },
    lasermirrors: { easy: 5, hard: 15, unit: "levels" },
    iceslide: { easy: 5, hard: 20, unit: "levels" },
    maketen: { easy: 40, hard: 120, unit: "points" },
    gardengrow: { easy: 500, hard: 3000, unit: "coins" },
    gravityflip: { easy: 150, hard: 600, unit: "m" },
    colorlinks: { easy: 5, hard: 15, unit: "boards" },
    sheepherder: { easy: 60, hard: 400, unit: "points" },
    colorbynumber: { easy: 200, hard: 700, unit: "points" },
    treasuredig: { easy: 150, hard: 600, unit: "points" },
    snowballduel: { easy: 30, hard: 70, unit: "points" },
    walljump: { easy: 100, hard: 500, unit: "m" },
    fireflyforest: { easy: 60, hard: 200, unit: "points" },
    notereader: { easy: 20, hard: 60, unit: "notes" },
    clockmaster: { easy: 15, hard: 40, unit: "clocks" },
    hexgame: { easy: 25, hard: 40, unit: "points" },
    colormixer: { easy: 600, hard: 740, unit: "points" },
    fractionpizza: { easy: 10, hard: 30, unit: "pizzas" },
    balancescale: { easy: 300, hard: 480, unit: "points" },
    pyramid: { easy: 60, hard: 160, unit: "points" },
    frogpond: { easy: 40, hard: 120, unit: "points" },
    trainswitch: { easy: 20, hard: 50, unit: "trains" },
    morsecode: { easy: 15, hard: 40, unit: "letters" },
    sailrace: { easy: 8, hard: 18, unit: "buoys" },
    binarybits: { easy: 12, hard: 30, unit: "numbers" },
    makechange: { easy: 10, hard: 25, unit: "customers" },
    symmetrypaint: { easy: 500, hard: 760, unit: "points" },
    balloonride: { easy: 4, hard: 10, unit: "letters" },
    dominoes: { easy: 50, hard: 90, unit: "points" },
    bigfish: { easy: 150, hard: 400, unit: "points" },
    mathdoku: { easy: 800, hard: 1050, unit: "points" },
    crossroads: { easy: 40, hard: 100, unit: "cars" },
    worldcapitals: { easy: 200, hard: 340, unit: "points" },
    atombuilder: { easy: 700, hard: 1000, unit: "points" },
    towerdefense: { easy: 700, hard: 1500, unit: "points" },
    moonphases: { easy: 90, hard: 140, unit: "points" },
    compassquest: { easy: 500, hard: 760, unit: "points" },
    beegarden: { easy: 100, hard: 250, unit: "honey" },
    helicave: { easy: 150, hard: 500, unit: "points" },
    numberline: { easy: 750, hard: 900, unit: "points" },
    romannumerals: { easy: 220, hard: 330, unit: "points" },
    tangram: { easy: 800, hard: 1100, unit: "points" },
    untangle: { easy: 700, hard: 900, unit: "points" },
    ballmaze: { easy: 500, hard: 800, unit: "points" },
    patternfinder: { easy: 220, hard: 330, unit: "points" },
    angleguess: { easy: 700, hard: 850, unit: "points" },
    pong: { easy: 60, hard: 120, unit: "points" },
    timestables: { easy: 250, hard: 300, unit: "points" },
    safecracker: { easy: 600, hard: 800, unit: "points" },
    aquarium: { easy: 5000, hard: 100000, unit: "pearls" },
    spirograph: { easy: 5, hard: 20, unit: "drawings" },
    catapult: { easy: 800, hard: 1500, unit: "points" },
    abacus: { easy: 250, hard: 320, unit: "points" },
    ropeswing: { easy: 150, hard: 500, unit: "points" },
    snowflake: { easy: 3, hard: 10, unit: "snowflakes" },
    pianoplay: { easy: 500, hard: 700, unit: "points" },
    colorflood: { easy: 3, hard: 8, unit: "levels" },
    rocketbuilder: { easy: 20, hard: 60, unit: "km" },
    harbourpilot: { easy: 10, hard: 40, unit: "boats" },
    icecreamstack: { easy: 150, hard: 400, unit: "points" },
    starconnect: { easy: 300, hard: 700, unit: "points" },
    firerescue: { easy: 20, hard: 60, unit: "people" },
    robotcode: { easy: 4, hard: 12, unit: "levels" },
    planetorder: { easy: 300, hard: 460, unit: "points" },
    skytraffic: { easy: 15, hard: 40, unit: "landings" },
    darkmaze: { easy: 400, hard: 900, unit: "points" },
    rpsai: { easy: 80, hard: 130, unit: "points" },
    paperplane: { easy: 300, hard: 1500, unit: "m" },
    dragrace: { easy: 800, hard: 900, unit: "points" },
    gofish: { easy: 70, hard: 110, unit: "points" },
    ufobeam: { easy: 40, hard: 90, unit: "points" },
    recyclesort: { easy: 200, hard: 450, unit: "points" },
    lemonade: { easy: 300, hard: 600, unit: "coins" },
    lavarise: { easy: 100, hard: 400, unit: "points" },
    papertoss: { easy: 8, hard: 25, unit: "baskets" },
    clawmachine: { easy: 120, hard: 300, unit: "points" },
    cupshuffle: { easy: 150, hard: 600, unit: "points" },
    ringtoss: { easy: 150, hard: 400, unit: "points" },
    skeeball: { easy: 250, hard: 450, unit: "points" },
    pancakeflip: { easy: 300, hard: 900, unit: "points" },
    juggle: { easy: 40, hard: 120, unit: "throws" },
    tightrope: { easy: 100, hard: 300, unit: "m" },
    flyswat: { easy: 250, hard: 600, unit: "points" },
    homerun: { easy: 150, hard: 500, unit: "points" },
    cricket: { easy: 30, hard: 70, unit: "runs" },
    curling: { easy: 60, hard: 110, unit: "points" },
    javelin: { easy: 500, hard: 850, unit: "points" },
    hurdles: { easy: 1100, hard: 1300, unit: "points" },
    badminton: { easy: 80, hard: 160, unit: "points" },
    rowing: { easy: 900, hard: 1150, unit: "points" },
    tablefootball: { easy: 80, hard: 180, unit: "points" },
    longdrive: { easy: 320, hard: 370, unit: "yards" },
    skijump: { easy: 150, hard: 250, unit: "points" },
    pegsolitaire: { easy: 250, hard: 610, unit: "points" },
    lightup: { easy: 3, hard: 10, unit: "puzzles" },
    bridges: { easy: 3, hard: 10, unit: "puzzles" },
    futoshiki: { easy: 3, hard: 10, unit: "puzzles" },
    skyscrapers: { easy: 3, hard: 10, unit: "puzzles" },
    binarypuzzle: { easy: 3, hard: 10, unit: "puzzles" },
    magicsquare: { easy: 4, hard: 9, unit: "squares" },
    numberpath: { easy: 3, hard: 10, unit: "puzzles" },
    tents: { easy: 3, hard: 10, unit: "puzzles" },
    netrotate: { easy: 3, hard: 10, unit: "puzzles" },
    pig: { easy: 120, hard: 160, unit: "points" },
    farkle: { easy: 1000, hard: 1500, unit: "points" },
    shutthebox: { easy: 30, hard: 40, unit: "points" },
    nim: { easy: 300, hard: 500, unit: "points" },
    war: { easy: 80, hard: 150, unit: "points" },
    snap: { easy: 100, hard: 160, unit: "points" },
    oldmaid: { easy: 100, hard: 150, unit: "points" },
    golfsolitaire: { easy: 600, hard: 850, unit: "points" },
    freecell: { easy: 600, hard: 1100, unit: "points" },
    spidersolitaire: { easy: 600, hard: 1100, unit: "points" },
    primehunter: { easy: 300, hard: 700, unit: "points" },
    elements: { easy: 1000, hard: 1500, unit: "points" },
    continents: { easy: 1800, hard: 2800, unit: "points" },
    foodchain: { easy: 800, hard: 1100, unit: "points" },
    coordinates: { easy: 1500, hard: 2400, unit: "points" },
    waterjugs: { easy: 700, hard: 1300, unit: "points" },
    alephbet: { easy: 1300, hard: 2000, unit: "points" },
    skeleton: { easy: 1200, hard: 1800, unit: "points" },
    timezones: { easy: 1300, hard: 2000, unit: "points" },
    rounding: { easy: 1500, hard: 2400, unit: "points" },
    gameoflife: { easy: 100, hard: 500, unit: "generations" },
    kaleidoscope: { easy: 3, hard: 10, unit: "artworks" },
    pizzamaker: { easy: 700, hard: 1100, unit: "points" },
    zengarden: { easy: 2, hard: 6, unit: "gardens" },
    xylophone: { easy: 150, hard: 400, unit: "points" },
    antcolony: { easy: 300, hard: 1500, unit: "food" },
    ecosystem: { easy: 100, hard: 300, unit: "days" },
    cakedecorator: { easy: 700, hard: 1100, unit: "points" },
    bubblewrap: { easy: 150, hard: 300, unit: "points" },
    marblerun: { easy: 700, hard: 1300, unit: "points" },
    spacedock: { easy: 500, hard: 1200, unit: "points" },
    snowplow: { easy: 1500, hard: 4000, unit: "points" },
    shieldspin: { easy: 40, hard: 120, unit: "points" },
    minecart: { easy: 400, hard: 1200, unit: "points" },
    lawnmower: { easy: 1200, hard: 3500, unit: "points" },
    kiteflyer: { easy: 200, hard: 600, unit: "points" },
    gravityslingshot: { easy: 500, hard: 900, unit: "points" },
    bubblediver: { easy: 400, hard: 1200, unit: "points" },
    skydiver: { easy: 500, hard: 900, unit: "points" },
    asteroidminer: { easy: 600, hard: 1500, unit: "points" },
    orderchaos: { easy: 100, hard: 200, unit: "points" },
    pentago: { easy: 100, hard: 200, unit: "points" },
    dodgem: { easy: 100, hard: 200, unit: "points" },
    foxgeese: { easy: 100, hard: 200, unit: "points" },
    backgammon: { easy: 300, hard: 600, unit: "points" },
    chinesecheckers: { easy: 200, hard: 500, unit: "points" },
    minigo: { easy: 200, hard: 400, unit: "points" },
    wallrace: { easy: 300, hard: 500, unit: "points" },
    teeko: { easy: 100, hard: 200, unit: "points" },
    harehounds: { easy: 100, hard: 200, unit: "points" },
    wordladder: { easy: 300, hard: 550, unit: "points" },
    wordgrid: { easy: 300, hard: 800, unit: "points" },
    letterhive: { easy: 300, hard: 700, unit: "points" },
    typingracer: { easy: 300, hard: 600, unit: "points" },
    rhymetime: { easy: 300, hard: 600, unit: "points" },
    oddoneout: { easy: 600, hard: 1300, unit: "points" },
    missingvowels: { easy: 700, hard: 1400, unit: "points" },
    compoundwords: { easy: 900, hard: 1400, unit: "points" },
    abcorder: { easy: 1200, hard: 2000, unit: "points" },
    wordchain: { easy: 400, hard: 900, unit: "points" },
    shuffleboard: { easy: 250, hard: 450, unit: "points" },
    bottleflip: { easy: 150, hard: 400, unit: "points" },
    bugblaster: { easy: 1500, hard: 4000, unit: "points" },
    orbitpong: { easy: 25, hard: 60, unit: "bounces" },
    cubedash: { easy: 300, hard: 900, unit: "m" },
    wavesurfer: { easy: 1200, hard: 3000, unit: "m" },
    tugofwar: { easy: 800, hard: 1350, unit: "points" },
    orbithop: { easy: 150, hard: 400, unit: "points" },
    glider: { easy: 400, hard: 1200, unit: "m" },
    highstriker: { easy: 450, hard: 700, unit: "points" },
    eightqueens: { easy: 2200, hard: 3400, unit: "points" },
    knightstour: { easy: 1600, hard: 2300, unit: "points" },
    rivercrossing: { easy: 1200, hard: 1500, unit: "points" },
    torchbridge: { easy: 900, hard: 1200, unit: "points" },
    leapfrog: { easy: 1000, hard: 1400, unit: "points" },
    matchstickmath: { easy: 500, hard: 1100, unit: "points" },
    fakecoin: { easy: 800, hard: 1100, unit: "points" },
    kakurasu: { easy: 2000, hard: 2800, unit: "points" },
    hitori: { easy: 2400, hard: 3600, unit: "points" },
    starbattle: { easy: 2400, hard: 3600, unit: "points" },
    shikaku: { easy: 1500, hard: 2300, unit: "points" },
    suguru: { easy: 1200, hard: 2000, unit: "points" },
    kropki: { easy: 800, hard: 1400, unit: "points" },
    nurikabe: { easy: 1500, hard: 2400, unit: "points" },
    kakuro: { easy: 900, hard: 1500, unit: "points" },
    fillomino: { easy: 1200, hard: 2000, unit: "points" },
    ships: { easy: 1500, hard: 2400, unit: "points" },
    mosaic: { easy: 1200, hard: 2000, unit: "points" },
    thermo: { easy: 1200, hard: 2000, unit: "points" },
    norinori: { easy: 1500, hard: 2400, unit: "points" },
    pentadrop: { easy: 3000, hard: 8000, unit: "points" },
    jewelfall: { easy: 3000, hard: 8000, unit: "points" },
    blobdrop: { easy: 3000, hard: 9000, unit: "points" },
    pilldrop: { easy: 2000, hard: 6000, unit: "points" },
    drilldown: { easy: 800, hard: 2000, unit: "points" },
    sanddrop: { easy: 2000, hard: 6000, unit: "points" },
    marbleshooter: { easy: 1500, hard: 4000, unit: "points" },
    raincatcher: { easy: 5, hard: 15, unit: "flowers" },
    tunneldigger: { easy: 400, hard: 1200, unit: "points" },
    twinlanes: { easy: 30, hard: 80, unit: "points" },
    pogojump: { easy: 200, hard: 600, unit: "m" },
    bouncerings: { easy: 150, hard: 500, unit: "points" },
    colorgate: { easy: 10, hard: 30, unit: "stars" },
    spinshooter: { easy: 300, hard: 900, unit: "points" },
    duckpond: { easy: 500, hard: 1200, unit: "points" },
    tabletennis: { easy: 15, hard: 40, unit: "points" },
    goalkeeper: { easy: 15, hard: 40, unit: "saves" },
    paperboat: { easy: 500, hard: 1500, unit: "points" },
    hookclimber: { easy: 150, hard: 500, unit: "m" },
    snowballroll: { easy: 600, hard: 2000, unit: "points" },
    spellit: { easy: 150, hard: 260, unit: "points" },
    numberbonds: { easy: 150, hard: 260, unit: "points" },
    evenorodd: { easy: 150, hard: 260, unit: "points" },
    greaterless: { easy: 150, hard: 260, unit: "points" },
    skipcount: { easy: 150, hard: 260, unit: "points" },
    shapesorter: { easy: 150, hard: 260, unit: "points" },
    countit: { easy: 150, hard: 260, unit: "points" },
    daysmonths: { easy: 150, hard: 260, unit: "points" },
    habitatmatch: { easy: 150, hard: 260, unit: "points" },
    factfamilies: { easy: 150, hard: 260, unit: "points" },
    breakthrough: { easy: 20, hard: 60, unit: "points" },
    clobber: { easy: 20, hard: 60, unit: "points" },
    hexapawn: { easy: 20, hard: 60, unit: "points" },
    konane: { easy: 20, hard: 60, unit: "points" },
    amazons: { easy: 20, hard: 60, unit: "points" },
    linesofaction: { easy: 20, hard: 60, unit: "points" },
    tablut: { easy: 20, hard: 60, unit: "points" },
    mutorere: { easy: 20, hard: 60, unit: "points" },
    achi: { easy: 20, hard: 60, unit: "points" },
    quarto: { easy: 20, hard: 60, unit: "points" },
    yukon: { easy: 600, hard: 1100, unit: "points" },
    scorpion: { easy: 600, hard: 1100, unit: "points" },
    fortythieves: { easy: 600, hard: 1100, unit: "points" },
    bakersdozen: { easy: 600, hard: 1100, unit: "points" },
    beleagueredcastle: { easy: 600, hard: 1100, unit: "points" },
    accordion: { easy: 350, hard: 450, unit: "points" },
    montecarlo: { easy: 400, hard: 1200, unit: "points" },
    canfield: { easy: 600, hard: 1100, unit: "points" },
    clockpatience: { easy: 52, hard: 156, unit: "cards" },
    tripeaks: { easy: 800, hard: 2500, unit: "points" },
    hearts: { easy: 100, hard: 160, unit: "points" },
    knockoutwhist: { easy: 40, hard: 100, unit: "points" },
    sevens: { easy: 100, hard: 200, unit: "points" },
    beggar: { easy: 300, hard: 700, unit: "points" },
    cheat: { easy: 100, hard: 200, unit: "points" },
    shipcaptaincrew: { easy: 40, hard: 70, unit: "points" },
    liarsdice: { easy: 100, hard: 180, unit: "points" },
    kingscorner: { easy: 100, hard: 160, unit: "points" },
    speed: { easy: 100, hard: 300, unit: "points" },
    ginrummy: { easy: 100, hard: 160, unit: "points" },
    highjump: { easy: 200, hard: 230, unit: "cm" },
    polevault: { easy: 500, hard: 580, unit: "cm" },
    shotput: { easy: 1900, hard: 2200, unit: "cm" },
    discus: { easy: 6000, hard: 7000, unit: "cm" },
    hammerthrow: { easy: 7000, hard: 8000, unit: "cm" },
    swimrace: { easy: 1, hard: 4, unit: "wins" },
    cyclesprint: { easy: 1, hard: 4, unit: "wins" },
    diving: { easy: 250, hard: 360, unit: "points" },
    longjump: { easy: 650, hard: 800, unit: "cm" },
    triplejump: { easy: 1350, hard: 1650, unit: "cm" },
    make24: { easy: 800, hard: 1400, unit: "points" },
    equationbalance: { easy: 150, hard: 260, unit: "points" },
    areaperimeter: { easy: 150, hard: 260, unit: "points" },
    fractioncompare: { easy: 150, hard: 260, unit: "points" },
    decimaldarts: { easy: 150, hard: 260, unit: "points" },
    percentpop: { easy: 150, hard: 260, unit: "points" },
    factortree: { easy: 150, hard: 260, unit: "points" },
    placevalue: { easy: 150, hard: 260, unit: "points" },
    synonymsnap: { easy: 150, hard: 260, unit: "points" },
    opposites: { easy: 150, hard: 260, unit: "points" },
    timeline: { easy: 150, hard: 260, unit: "points" },
    israelmap: { easy: 150, hard: 260, unit: "points" },
    landmarks: { easy: 150, hard: 260, unit: "points" },
    currencies: { easy: 150, hard: 260, unit: "points" },
    languages: { easy: 150, hard: 260, unit: "points" },
    rivers: { easy: 150, hard: 260, unit: "points" },
    inventions: { easy: 150, hard: 260, unit: "points" },
    mountains: { easy: 150, hard: 260, unit: "points" },
    animalfacts: { easy: 150, hard: 260, unit: "points" },
    spacefacts: { easy: 150, hard: 260, unit: "points" },
    slitherlink: { easy: 1100, hard: 1900, unit: "points" },
    sumerase: { easy: 1100, hard: 2000, unit: "points" },
    kurodoko: { easy: 1100, hard: 2000, unit: "points" },
    killersudoku: { easy: 1100, hard: 2000, unit: "points" },
    lits: { easy: 1100, hard: 2000, unit: "points" },
    dominosa: { easy: 1100, hard: 2000, unit: "points" },
    yinyang: { easy: 1100, hard: 2000, unit: "points" },
    magnets: { easy: 1100, hard: 2000, unit: "points" },
    tapa: { easy: 1100, hard: 2000, unit: "points" },
    masyu: { easy: 1100, hard: 2000, unit: "points" },
    retroracer: { easy: 1500, hard: 4000, unit: "points" },
    slotcars: { easy: 650, hard: 900, unit: "points" },
    vectorrace: { easy: 850, hard: 1050, unit: "points" },
    pitstop: { easy: 3500, hard: 4800, unit: "points" },
    traindriver: { easy: 2500, hard: 3500, unit: "points" },
    rallydrift: { easy: 1200, hard: 2400, unit: "points" },
    speedboat: { easy: 2200, hard: 2800, unit: "points" },
    tractorpull: { easy: 650, hard: 900, unit: "points" },
    deliveryrush: { easy: 1500, hard: 3000, unit: "points" },
    bobsled: { easy: 1000, hard: 1220, unit: "points" },
    airrace: { easy: 1600, hard: 2100, unit: "points" },
    pitchear: { easy: 150, hard: 260, unit: "points" },
    chordquiz: { easy: 150, hard: 260, unit: "points" },
    instruments: { easy: 150, hard: 260, unit: "points" },
    musicterms: { easy: 150, hard: 260, unit: "points" },
    tempotap: { easy: 4500, hard: 6500, unit: "points" },
    rhythmcopy: { easy: 2200, hard: 3400, unit: "points" },
    tonematrix: { easy: 3, hard: 10, unit: "tunes" },
    pitchslide: { easy: 1800, hard: 2500, unit: "points" },
    bottletuner: { easy: 650, hard: 900, unit: "points" },
    notevalues: { easy: 150, hard: 260, unit: "points" },
    humanbody: { easy: 150, hard: 260, unit: "points" },
    cellparts: { easy: 150, hard: 260, unit: "points" },
    peagenetics: { easy: 150, hard: 260, unit: "points" },
    balanceeq: { easy: 150, hard: 260, unit: "points" },
    sinkfloat: { easy: 150, hard: 260, unit: "points" },
    pendulum: { easy: 900, hard: 1400, unit: "points" },
    wavematch: { easy: 1500, hard: 1800, unit: "points" },
    gaslab: { easy: 1000, hard: 1300, unit: "points" },
    chargehockey: { easy: 800, hard: 1200, unit: "points" },
    rippletank: { easy: 3, hard: 5, unit: "experiments" },
    timescircle: { easy: 3, hard: 10, unit: "artworks" },
    flowfield: { easy: 3, hard: 10, unit: "artworks" },
    fractaltree: { easy: 3, hard: 10, unit: "artworks" },
    tilemaker: { easy: 3, hard: 10, unit: "artworks" },
    stainedglass: { easy: 3, hard: 10, unit: "artworks" },
    marbling: { easy: 3, hard: 10, unit: "artworks" },
    harmonograph: { easy: 3, hard: 10, unit: "artworks" },
    sandart: { easy: 3, hard: 10, unit: "artworks" },
    tinytown: { easy: 3, hard: 10, unit: "artworks" },
    lavalamp: { easy: 3, hard: 10, unit: "artworks" },
    homophones: { easy: 150, hard: 260, unit: "points" },
    plurals: { easy: 150, hard: 260, unit: "points" },
    spellcheck: { easy: 150, hard: 260, unit: "points" },
    idioms: { easy: 150, hard: 260, unit: "points" },
    partsofspeech: { easy: 150, hard: 260, unit: "points" },
    wordtranslate: { easy: 150, hard: 260, unit: "points" },
    prefixes: { easy: 150, hard: 260, unit: "points" },
    cryptogram: { easy: 900, hard: 1300, unit: "points" },
    picturecrossword: { easy: 700, hard: 1000, unit: "points" },
    anagramrush: { easy: 900, hard: 1600, unit: "points" },
    isolation: { easy: 20, hard: 60, unit: "points" },
    sim: { easy: 20, hard: 60, unit: "points" },
    chomp: { easy: 20, hard: 60, unit: "points" },
    neutreeko: { easy: 20, hard: 60, unit: "points" },
    domineering: { easy: 20, hard: 60, unit: "points" },
    jungle: { easy: 20, hard: 60, unit: "points" },
    edgepush: { easy: 20, hard: 60, unit: "points" },
    alquerque: { easy: 20, hard: 60, unit: "points" },
    baghchal: { easy: 20, hard: 60, unit: "points" },
    musketeers: { easy: 20, hard: 60, unit: "points" },
    slant: { easy: 1100, hard: 2000, unit: "points" },
    signpost: { easy: 1100, hard: 2000, unit: "points" },
    galaxies: { easy: 1100, hard: 2000, unit: "points" },
    mapcolor: { easy: 1100, hard: 2000, unit: "points" },
    twiddle: { easy: 1100, hard: 2000, unit: "points" },
    rowshift: { easy: 1100, hard: 2000, unit: "points" },
    traintracks: { easy: 1100, hard: 2000, unit: "points" },
    jigsawsudoku: { easy: 1100, hard: 2000, unit: "points" },
    abclogic: { easy: 1100, hard: 2000, unit: "points" },
    hidato: { easy: 1100, hard: 2000, unit: "points" },
    babyanimals: { easy: 150, hard: 260, unit: "points" },
    animalsounds: { easy: 150, hard: 260, unit: "points" },
    startswith: { easy: 150, hard: 260, unit: "points" },
    picturesums: { easy: 150, hard: 260, unit: "points" },
    whatsnext: { easy: 150, hard: 260, unit: "points" },
    biggersmaller: { easy: 150, hard: 260, unit: "points" },
    dottodot: { easy: 500, hard: 800, unit: "points" },
    colorbaskets: { easy: 450, hard: 650, unit: "points" },
    feelings: { easy: 150, hard: 260, unit: "points" },
    shadowmatch: { easy: 150, hard: 260, unit: "points" },
    hexescape: { easy: 200, hard: 600, unit: "points" },
    bubblesplit: { easy: 600, hard: 1800, unit: "points" },
    moonbuggy: { easy: 500, hard: 1500, unit: "points" },
    tubeblaster: { easy: 800, hard: 2500, unit: "points" },
    skyjoust: { easy: 800, hard: 2400, unit: "points" },
    paperroute: { easy: 500, hard: 1500, unit: "points" },
    cubehop: { easy: 800, hard: 2000, unit: "points" },
    flowrush: { easy: 300, hard: 900, unit: "points" },
    skytaxi: { easy: 300, hard: 900, unit: "points" },
    dinosaurs: { easy: 150, hard: 260, unit: "points" },
    oceans: { easy: 150, hard: 260, unit: "points" },
    jewishholidays: { easy: 150, hard: 260, unit: "points" },
    hebrewmonths: { easy: 150, hard: 260, unit: "points" },
    unitconvert: { easy: 150, hard: 260, unit: "points" },
    foodgroups: { easy: 150, hard: 260, unit: "points" },
    sportsquiz: { easy: 150, hard: 260, unit: "points" },
    computerparts: { easy: 150, hard: 260, unit: "points" },
    birds: { easy: 150, hard: 260, unit: "points" },
    insects: { easy: 150, hard: 260, unit: "points" },
    orderops: { easy: 150, hard: 260, unit: "points" },
    squareroots: { easy: 150, hard: 260, unit: "points" },
    divisibility: { easy: 150, hard: 260, unit: "points" },
    dotestimate: { easy: 150, hard: 260, unit: "points" },
    averages: { easy: 150, hard: 260, unit: "points" },
    negatives: { easy: 150, hard: 260, unit: "points" },
    symmetrylines: { easy: 150, hard: 260, unit: "points" },
    polygons: { easy: 150, hard: 260, unit: "points" },
    probability: { easy: 150, hard: 260, unit: "points" },
    graphreader: { easy: 150, hard: 260, unit: "points" },
    ringfortress: { easy: 800, hard: 2000, unit: "points" },
    castlebounce: { easy: 500, hard: 1500, unit: "points" },
    eggcatch: { easy: 600, hard: 1500, unit: "points" },
    icepush: { easy: 600, hard: 1600, unit: "points" },
    barrelclimb: { easy: 800, hard: 2000, unit: "points" },
    startunnel: { easy: 1000, hard: 2500, unit: "points" },
    juicebar: { easy: 600, hard: 1500, unit: "points" },
    caveraid: { easy: 800, hard: 2000, unit: "points" },
    helirescue: { easy: 800, hard: 2000, unit: "points" },
    torpedorun: { easy: 800, hard: 1600, unit: "points" },
    quickdraw: { easy: 300, hard: 800, unit: "points" },
    cannonduel: { easy: 500, hard: 900, unit: "points" },
    topspin: { easy: 500, hard: 900, unit: "points" },
    pegshot: { easy: 1500, hard: 5000, unit: "points" },
    ricochettanks: { easy: 600, hard: 1200, unit: "points" },
    ropecut: { easy: 500, hard: 1800, unit: "points" },
    dodgeballs: { easy: 300, hard: 900, unit: "points" },
    balloonbattle: { easy: 500, hard: 1200, unit: "points" },
    slopeglide: { easy: 1500, hard: 4000, unit: "m" },
    tramptricks: { easy: 1500, hard: 5000, unit: "points" },
    dominochain: { easy: 3, hard: 6, unit: "levels" },
    shapeshifter: { easy: 30, hard: 80, unit: "walls" },
    weatherwizard: { easy: 3, hard: 6, unit: "days" },
    inkbridge: { easy: 4, hard: 8, unit: "levels" },
    mirrortwins: { easy: 5, hard: 15, unit: "level" },
    orbitbuilder: { easy: 3, hard: 6, unit: "level" },
    timeloop: { easy: 5, hard: 12, unit: "loops" },
    echobat: { easy: 300, hard: 1000, unit: "metres" },
    dropmerge: { easy: 5000, hard: 30000, unit: "points" },
    colorlines: { easy: 200, hard: 800, unit: "points" },
    sumopush: { easy: 1, hard: 5, unit: "wins" },
    timberchop: { easy: 100, hard: 300, unit: "chops" },
    codebreaker: { easy: 7, hard: 5, unit: "tries (fewer is better)" },
    fruitcatcher: { easy: 500, hard: 2000, unit: "points" },
    carsoccer: { easy: 1, hard: 5, unit: "wins" },
    ultimatetictactoe: { easy: 1, hard: 5, unit: "wins" },
    goldminer: { easy: 3000, hard: 10000, unit: "dollars" },
    watersort: { easy: 10, hard: 30, unit: "level" },
    dodge: { easy: 30, hard: 90, unit: "seconds" },
    slimevolley: { easy: 1, hard: 5, unit: "wins" },
    ninemensmorris: { easy: 1, hard: 5, unit: "wins" },
    spotthedifference: { easy: 1500, hard: 4000, unit: "points" },
    turbokart: { easy: 3, hard: 1, unit: "place (lower is better)" },
    jigsaw: { easy: 1, hard: 5, unit: "puzzles" },
    castlesmash: { easy: 3000, hard: 8000, unit: "points" },
    bombmaze: { easy: 1500, hard: 5000, unit: "points" },
    boxpusher: { easy: 5, hard: 10, unit: "levels" },
    ludo: { easy: 1, hard: 3, unit: "wins" },
    pinball: { easy: 20000, hard: 80000, unit: "points" },
    neonslope: { easy: 300, hard: 1200, unit: "points" },
    parkingpro: { easy: 9, hard: 18, unit: "stars" },
    blackhole: { easy: 500, hard: 1500, unit: "points" },
    sandbox: { easy: 1, hard: 5, unit: "creations" },
    targetrush: { easy: 1500, hard: 4000, unit: "points" },
    beatmaker: { easy: 1, hard: 5, unit: "beats" },
    colorhop: { easy: 10, hard: 40, unit: "stars" },
    zombiesurvival: { easy: 5, hard: 12, unit: "wave" },
    burgerchef: { easy: 100, hard: 300, unit: "dollars" },
    crazyeights: { easy: 1, hard: 5, unit: "wins" },
    paintterritory: { easy: 20, hard: 45, unit: "% of the map" },
    celleater: { easy: 300, hard: 1200, unit: "mass" },
    fireworks: { easy: 20, hard: 100, unit: "fireworks" },
    dicefive: { easy: 180, hard: 260, unit: "points" },
    skislope: { easy: 1500, hard: 4000, unit: "points" },
    balloonpop: { easy: 1500, hard: 4000, unit: "points" },
    snakesladders: { easy: 1, hard: 3, unit: "wins" },
    archery: { easy: 60, hard: 85, unit: "points" },
    jetpackdash: { easy: 800, hard: 3000, unit: "metres" },
    brickballs: { easy: 30, hard: 80, unit: "turns" },
    memorygrid: { easy: 8, hard: 15, unit: "level" },
    higherlower: { easy: 300, hard: 1200, unit: "points" },
    reactiontest: { easy: 300, hard: 220, unit: "ms average (lower is better)" },
    colortrick: { easy: 25, hard: 50, unit: "points" },
    plinko: { easy: 250, hard: 600, unit: "points" },
    darts: { easy: 25, hard: 14, unit: "darts (fewer is better)" },
    moonlander: { easy: 500, hard: 2500, unit: "points" },
    lightbikes: { easy: 3, hard: 10, unit: "rounds won" },
    alieninvaders: { easy: 1500, hard: 6000, unit: "points" },
    citydefender: { easy: 3000, hard: 15000, unit: "points" },
    stickbridge: { easy: 10, hard: 40, unit: "points" },
    pianotiles: { easy: 50, hard: 200, unit: "tiles" },
    knifethrow: { easy: 60, hard: 250, unit: "points" },
    helixdrop: { easy: 100, hard: 600, unit: "points" },
    tilematch: { easy: 300, hard: 1500, unit: "points" },
    picturecross: { easy: 300, hard: 1200, unit: "points" },
    trafficjam: { easy: 300, hard: 1200, unit: "points" },
    pipeconnect: { easy: 300, hard: 1200, unit: "points" },
    wordscramble: { easy: 200, hard: 800, unit: "points" },
    hangman: { easy: 300, hard: 1500, unit: "points" },
    slidepuzzle: { easy: 300, hard: 1200, unit: "points" },
    hanoi: { easy: 300, hard: 1500, unit: "points" },
    mancala: { easy: 500, hard: 1000, unit: "points" },
    lightsout: { easy: 300, hard: 1000, unit: "points" },
    fiveinarow: { easy: 500, hard: 1000, unit: "points" },
    dotsboxes: { easy: 400, hard: 800, unit: "points" },
    reversi: { easy: 500, hard: 1000, unit: "points" },
    ballsort: { easy: 300, hard: 1200, unit: "points" },
    checkers:     { easy: 1,    hard: 4,     unit: "wins in a row" },
    sudoku:       { easy: 800,  hard: 3000,  unit: "points" },
    solitaire:    { easy: 300,  hard: 1500,  unit: "points" },
    seabattle:    { easy: 500,  hard: 1500,  unit: "points" },
    castledefense:{ easy: 800,  hard: 2500,  unit: "points" },
    wordguess:    { easy: 300,  hard: 1500,  unit: "points" },
    wordsearch:   { easy: 300,  hard: 1500,  unit: "points" },
    flagquiz:     { easy: 400,  hard: 1200,  unit: "points" },
    rhythmtap:    { easy: 5000, hard: 30000, unit: "points" },
    idlebakery:   { easy: 1000, hard: 100000, unit: "cupcakes" },
    tankbattle:   { easy: 1000, hard: 5000,  unit: "points" },
    fishing:      { easy: 200,  hard: 800,   unit: "points" },
    maze:         { easy: 200,  hard: 800,   unit: "points" }
};

// ---------- Dates ----------
export function dayKey(d = new Date()) {
    // local date, e.g. "2026-11-04"
    const z = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
export function weekKey(d = new Date()) {
    // ISO week, e.g. "2026-W45" (weeks start on Monday)
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const day = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - day);
    const y = t.getUTCFullYear();
    const w = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7);
    return `${y}-W${String(w).padStart(2, "0")}`;
}

// ---------- Daily challenge: same for everyone, changes every day ----------
export function dailyChallenge(d = new Date(), premiumGames = []) {
    // Only free games, so every player can do it
    const pool = Object.keys(TARGETS).filter((id) => !premiumGames.includes(id));
    const key = dayKey(d);
    let h = 0;
    for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const game = pool[h % pool.length];
    return { day: key, game, target: TARGETS[game].easy, unit: TARGETS[game].unit };
}
export function dailyStreak(daily = {}, d = new Date()) {
    let streak = 0;
    const t = new Date(d);
    if (!daily[dayKey(t)]) t.setDate(t.getDate() - 1); // today not done yet: count from yesterday
    while (daily[dayKey(t)]) { streak++; t.setDate(t.getDate() - 1); }
    return streak;
}

// ---------- XP and levels ----------
export function xpFor(games = {}, profile = {}) {
    let xp = 0;
    for (const [id, g] of Object.entries(games)) {
        xp += (g.plays || 0) * 10;                                   // 10 XP per game played
        const t = TARGETS[id];
        if (t && (g.best || 0) >= t.easy) xp += 50;                  // bonus for a good score
        if (t && (g.best || 0) >= t.hard) xp += 150;                 // big bonus for a great score
    }
    xp += Object.keys(profile.daily || {}).length * 40;              // 40 XP per daily challenge
    const s = profile.stats || {};
    xp += (s.onlineGames || 0) * 10 + (s.onlineWins || 0) * 20;      // online games count too
    return xp;
}
// Level n needs 50·n·(n−1) XP in total: level 2 = 100, level 3 = 300, level 4 = 600 …
export function levelFor(xp) {
    let lvl = 1;
    while (50 * (lvl + 1) * lvl <= xp) lvl++;
    const cur = 50 * lvl * (lvl - 1), next = 50 * (lvl + 1) * lvl;
    return { level: lvl, xp, into: xp - cur, need: next - cur, pct: Math.floor(((xp - cur) / (next - cur)) * 100) };
}

// ---------- Achievements ----------
// cat = which group the badge shows in on the profile page
// p.stats (written by hub.js): { rated, comments, onlineGames, onlineWins }
const A = (cat, id, icon, name, desc, test) => ({ cat, id, icon, name, desc, test });
const st = (p, k) => (p.stats && p.stats[k]) || 0;
const lvl = (g, p) => levelFor(xpFor(g, p)).level;
const tagPlayed = (g, tag) => Object.keys(GAMES).filter((id) => GAMES[id].tags.includes(tag) && g[id] && g[id].plays).length;
const tagTotal = (tag) => Object.keys(GAMES).filter((id) => GAMES[id].tags.includes(tag)).length;
export const ACH_CATS = { play: "🎮 Playing", skill: "⭐ Skill", daily: "📅 Daily", social: "💬 Social", online: "🌐 Online", master: "👑 Game masters" };
export const ACHIEVEMENTS = [
    A("play", "first",    "🎮", "First game",       "Play any game",                       (g) => played(g) >= 1),
    A("play", "five",     "🖐️", "Explorer",         "Play 5 different games",              (g) => played(g) >= 5),
    A("play", "ten",      "🧭", "Adventurer",       "Play 10 different games",             (g) => played(g) >= 10),
    A("play", "twentyfive","🗺️", "Globetrotter",    "Play 25 different games",             (g) => played(g) >= 25),
    A("play", "all",      "🌍", "Tried them all",   "Play every game on the hub",          (g, p, n) => played(g) >= n),
    A("play", "plays50",  "🔥", "Keen player",      "Play 50 games in total",              (g) => plays(g) >= 50),
    A("play", "plays250", "💪", "Unstoppable",      "Play 250 games in total",             (g) => plays(g) >= 250),
    A("play", "plays1000","🌋", "Hub legend",       "Play 1,000 games in total",           (g) => plays(g) >= 1000),
    A("play", "sports",   "⚽", "Sports fan",       "Play 8 sports games",                 (g) => tagPlayed(g, "sports") >= Math.min(8, tagTotal("sports"))),
    A("play", "brainy",   "🧩", "Puzzle lover",     "Play 8 puzzle games",                 (g) => tagPlayed(g, "puzzle") >= Math.min(8, tagTotal("puzzle"))),
    A("play", "words",    "🔤", "Word nerd",        "Play every word game",                (g) => tagPlayed(g, "word") >= tagTotal("word")),
    A("play", "artist",   "🎨", "Artist",           "Make a picture in Pixel Paint",       (g) => !!(g.pixelpaint && g.pixelpaint.plays)),
    A("play", "level5",   "🥉", "Level 5",          "Reach level 5",                       (g, p) => lvl(g, p) >= 5),
    A("play", "level10",  "🥈", "Level 10",         "Reach level 10",                      (g, p) => lvl(g, p) >= 10),
    A("play", "level20",  "🥇", "Level 20",         "Reach level 20",                      (g, p) => lvl(g, p) >= 20),
    A("skill", "good3",   "⭐", "Getting good",     "Reach a daily-challenge score in 3 games", (g) => over(g, "easy") >= 3),
    A("skill", "good10",  "🌟", "All-rounder",      "Reach a daily-challenge score in 10 games", (g) => over(g, "easy") >= 10),
    A("skill", "good25",  "💫", "Superstar",        "Reach a daily-challenge score in 25 games", (g) => over(g, "easy") >= 25),
    A("skill", "pro",     "🏆", "Pro",              "Reach an expert score in any game",   (g) => over(g, "hard") >= 1),
    A("skill", "legend",  "👑", "Legend",           "Reach expert scores in 5 games",      (g) => over(g, "hard") >= 5),
    A("skill", "mastermind","🧠", "Grand master",   "Reach expert scores in 15 games",     (g) => over(g, "hard") >= 15),
    A("daily", "daily1",  "📅", "Daily player",     "Finish a daily challenge",            (g, p) => Object.keys(p.daily || {}).length >= 1),
    A("daily", "daily10", "📌", "Regular",          "Finish 10 daily challenges",          (g, p) => Object.keys(p.daily || {}).length >= 10),
    A("daily", "streak3", "📆", "On a roll",        "Finish daily challenges 3 days in a row", (g, p) => dailyStreak(p.daily) >= 3),
    A("daily", "streak7", "🗓️", "Week warrior",     "Finish daily challenges 7 days in a row", (g, p) => dailyStreak(p.daily) >= 7),
    A("daily", "streak30","🏅", "Month master",     "Finish daily challenges 30 days in a row", (g, p) => dailyStreak(p.daily) >= 30),
    A("social", "avatar", "😎", "New look",         "Pick an avatar on your profile",      (g, p) => !!p.avatar),
    A("social", "fav5",   "❤️", "Collector",        "Add 5 games to your favorites",       (g, p) => (p.favorites || []).length >= 5),
    A("social", "rate1",  "⭐", "Critic",           "Rate a game",                         (g, p) => st(p, "rated") >= 1),
    A("social", "rate10", "📝", "Top critic",       "Rate 10 games",                       (g, p) => st(p, "rated") >= 10),
    A("social", "comment","💬", "Say hello",        "Write a comment on a game",           (g, p) => st(p, "comments") >= 1),
    A("social", "premium","★",  "Supporter",        "Get Premium",                         (g, p) => !!p.premium),
    A("social", "maker",  "🛠️", "Level designer",   "Publish a level in the Level Maker",  (g, p) => st(p, "levels") >= 1),
    A("social", "coder",  "🧑‍💻", "Game maker",       "Publish a game from the Game Studio", (g, p) => st(p, "creations") >= 1),
    A("social", "petpal", "🐾", "Best friends",     "Grow your Hub pet into a Grown-up",   (g, p) => !!(p.pet && p.pet.xp >= 1500)),
    A("online", "online1","🌐", "Online!",          "Play an online game with a friend",   (g, p) => st(p, "onlineGames") >= 1),
    A("online", "onwin1", "🤝", "First online win", "Win an online game",                  (g, p) => st(p, "onlineWins") >= 1),
    A("online", "onwin10","🎖️", "Online champion",  "Win 10 online games",                 (g, p) => st(p, "onlineWins") >= 10),
    A("online", "online25","📡", "Always online",   "Play 25 online games",                (g, p) => st(p, "onlineGames") >= 25),
    // one "master" badge for every game with a score: reach its expert score
    ...Object.keys(TARGETS).filter((id) => GAMES[id]).map((id) => A("master", "m_" + id, "👑", GAMES[id].name + " master",
        `Score ${TARGETS[id].hard.toLocaleString("en")} ${TARGETS[id].unit} in ${GAMES[id].name}`, (g) => best(g, id) >= TARGETS[id].hard))
];
function played(g) { return Object.values(g).filter((x) => x.plays).length; }
function plays(g) { return Object.values(g).reduce((n, x) => n + (x.plays || 0), 0); }
function best(g, id) { return (g[id] && g[id].best) || 0; }
function over(g, lvl) { return Object.keys(TARGETS).filter((id) => best(g, id) >= TARGETS[id][lvl]).length; }

export function achievementsFor(games = {}, profile = {}, totalGames = Object.keys(GAMES).length) {
    return ACHIEVEMENTS.map((a) => ({ ...a, done: !!a.test(games, profile, totalGames) }));
}

// ---------- Avatars (free for everyone) ----------
export const AVATARS = ["😎", "🤖", "👾", "🦊", "🐼", "🐯", "🦁", "🐸", "🐧", "🦄", "🐙", "🦖", "🐶", "🐱", "🐵", "🦉",
    "⚽", "🏀", "🎮", "🚀", "⭐", "🔥", "⚡", "🌈", "🍕", "🧁", "👑", "🎨", "🎸", "🏆", "💎", "🛸"];

// ---------- Avatar frames (Premium) ----------
export const FRAMES = {
    none:    { name: "None",    premium: false, css: "" },
    gold:    { name: "Gold",    premium: true,  css: "box-shadow:0 0 0 3px #ffc94d,0 0 14px #ffc94d88" },
    neon:    { name: "Neon",    premium: true,  css: "box-shadow:0 0 0 3px #2ee6c9,0 0 16px #2ee6c9aa" },
    fire:    { name: "Fire",    premium: true,  css: "box-shadow:0 0 0 3px #ff4d8d,0 0 0 6px #ff9d4d,0 0 18px #ff4d8d99" },
    rainbow: { name: "Rainbow", premium: true,  css: "box-shadow:0 0 0 2px #ff4d8d,0 0 0 4px #ffc94d,0 0 0 6px #2ee6a0,0 0 0 8px #7c5cff" }
};

// ---------- Skins (Premium) ----------
export const SKINS = {
    spaceshooter: { label: "Ship", options: { classic: ["Classic", "#2ee6c9"], gold: ["Gold", "#ffc94d"], pink: ["Pink", "#ff4d8d"], violet: ["Violet", "#a15cff"], white: ["Ghost", "#eef0ff"] } },
    subwaysurfer: { label: "Hoodie", options: { classic: ["Classic", "#7c5cff"], red: ["Red", "#ff4d4d"], green: ["Green", "#2ee6a0"], gold: ["Gold", "#ffc94d"], black: ["Shadow", "#2a2d3a"] } },
    dinogame:     { label: "Dino", options: { classic: ["Classic", "#eef0ff"], green: ["Green", "#2ee6a0"], pink: ["Pink", "#ff4d8d"], gold: ["Gold", "#ffc94d"], blue: ["Blue", "#4da3ff"] } },
    breakout:     { label: "Paddle", options: { classic: ["Classic", "#2ee6c9"], pink: ["Pink", "#ff4d8d"], gold: ["Gold", "#ffc94d"], violet: ["Violet", "#a15cff"], white: ["White", "#eef0ff"] } }
};

// ---------- Name filter ----------
// Blocks rude words in display names (English + Hebrew), including common tricks like "sh1t" or "s.h.i.t".
const BAD = [
    "fuck", "fuk", "fck", "shit", "bitch", "btch", "cunt", "dick", "cock", "pussy", "penis", "vagina", "sex", "porn",
    "nude", "naked", "boob", "tits", "ass", "arse", "bastard", "slut", "whore", "hoe", "fag", "gay", "nigg", "nigr", "retard",
    "rape", "kill", "nazi", "hitler", "isis", "pedo", "piss", "wank", "crap", "damn", "hell", "stupid", "idiot", "dumb", "loser", "suck",
    "זין", "כוס", "זונה", "שרמוטה", "מניאק", "חרא", "מזדיין", "לזיין", "הומו", "קוקסינל", "מפגר", "דביל", "אידיוט", "סקס", "פורנו", "ערבי מסריח", "נאצי", "היטלר"
];
// Short words that are only bad on their own (so "Glass", "Hello", "Shell" are fine)
const WHOLE_ONLY = ["ass", "arse", "hoe", "hell", "sex", "gay", "dumb", "crap", "damn", "kill", "suck", "piss", "tits"];
const LEET = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b", "@": "a", "$": "s", "!": "i", "|": "i" };

export function nameProblem(name) {
    const raw = String(name || "").trim();
    if (raw.length < 2) return "Your name needs at least 2 characters.";
    if (raw.length > 20) return "Please keep your name to 20 characters or less.";
    if (/https?:|www\.|\.com|@/i.test(raw)) return "Names can't have links or emails in them.";
    if (/\d{6,}/.test(raw)) return "Names can't have phone numbers in them.";
    const lower = raw.toLowerCase();
    const words = lower.split(/[^a-z0-9֐-׿@$!|]+/).map(deleet).filter(Boolean);
    const squashed = deleet(lower).replace(/[^a-z֐-׿]/g, "").replace(/(.)\1+/g, "$1");
    for (const w of BAD) {
        if (WHOLE_ONLY.includes(w)) { if (words.includes(w)) return "Please choose a friendlier name."; }
        else if (squashed.includes(deleet(w).replace(/[^a-z\u0590-\u05ff]/g, "").replace(/(.)\1+/g, "$1")) || words.some((x) => x.includes(w))) return "Please choose a friendlier name.";
    }
    return null;
}
function deleet(s) { return s.replace(/[0134578@$!|]/g, (c) => LEET[c] || c); }

// ---------- Comment filter ----------
// Blocks rude words, links, emails and phone numbers in comments. Returns a problem message or null.
export function textProblem(text) {
    const raw = String(text || "").trim();
    if (raw.length < 2) return "Write a bit more first.";
    if (raw.length > 300) return "Comments can be up to 300 characters.";
    if (/https?:|www\.|\.(com|net|org|io|co|il|ly|gg|me)\b|@/i.test(raw)) return "Comments can't have links or emails in them.";
    if (/(\d[\s-]?){7,}/.test(raw)) return "Comments can't have phone numbers in them.";
    if (/(.)\1{9,}/.test(raw)) return "Please don't spam.";
    const lower = raw.toLowerCase();
    let tokens = lower.split(/[^a-z0-9֐-׿@$!|]+/).filter(Boolean);
    // join spaced-out letters: "s h i t" -> "shit"
    const joined = [];
    for (let i = 0; i < tokens.length; i++) {
        if (tokens[i].length === 1) { let w = ""; while (i < tokens.length && tokens[i].length === 1) w += tokens[i++]; i--; joined.push(w); }
        else joined.push(tokens[i]);
    }
    const words = joined.map(deleet);
    for (const w of BAD) {
        const bw = deleet(w);
        if (WHOLE_ONLY.includes(w)) { if (words.some((x) => x === bw || x.replace(/(.)\1+/g, "$1") === bw)) return "Please keep comments friendly."; }
        else if (words.some((x) => x.includes(bw) || x.replace(/(.)\1+/g, "$1").includes(bw.replace(/(.)\1+/g, "$1")))) return "Please keep comments friendly.";
    }
    return null;
}
