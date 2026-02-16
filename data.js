// ============================================
// IRBC Counselor App - Data
// ============================================

// Cabin to Team Mapping
const cabinTeamMap = {
    // Blue Team (House Azure)
    "Adoption 15": { team: "Sons of Orleans", house: "blue", zipline: { day: "Tuesday", time: "2:40 PM" } },
    "Adoption 17": { team: "The Chevaliers", house: "blue", zipline: { day: "Tuesday", time: "2:40 PM" } },
    "Barn 19": { team: "Fleurguard", house: "blue", zipline: { day: "Monday", time: "2:20 PM" } },
    "Barn 20": { team: "Fleurguard", house: "blue", zipline: { day: "Wednesday", time: "2:00 PM" } },
    "Barn 29": { team: "The Montlions", house: "blue", zipline: { day: "Tuesday", time: "2:20 PM" } },
    "Barn 30": { team: "Fleurguard", house: "blue", zipline: { day: "Friday", time: "2:40 PM" } },
    "Faith 12": { team: "The Montlions", house: "blue", zipline: { day: "Tuesday", time: "2:20 PM" } },
    "Faith 13": { team: "The Montlions", house: "blue", zipline: { day: "Tuesday", time: "2:20 PM" } },
    "FY 7": { team: "The Chevaliers", house: "blue", zipline: { day: "Tuesday", time: "3:20 PM" } },
    "FY 8": { team: "The Chevaliers", house: "blue", zipline: { day: "Tuesday", time: "3:20 PM" } },
    "FY 11": { team: "Sons of Orleans", house: "blue", zipline: { day: "Tuesday", time: "2:20 PM" } },
    "FY 12": { team: "Sons of Orleans", house: "blue", zipline: { day: "Tuesday", time: "2:20 PM" } },
    "Barn 22": { team: "The Valiants", house: "blue", zipline: { day: "Wednesday", time: "3:00 PM" } },
    "Barn 23": { team: "The Valiants", house: "blue", zipline: { day: "Wednesday", time: "2:40 PM" } },
    "Grace 25": { team: "The Valiants", house: "blue", zipline: { day: "Wednesday", time: "2:40 PM" } },
    "Grace 26": { team: "The Valiants", house: "blue", zipline: { day: "Wednesday", time: "3:00 PM" } },
    "Sanctification 31": { team: "The Valiants", house: "blue", zipline: { day: "Friday", time: "2:00 PM" } },
    "Salvation 1": { team: "Fleurguard", house: "blue", zipline: { day: "Monday", time: "2:20 PM" } },
    "Security 20": { team: "Fleurguard", house: "blue", zipline: { day: "Wednesday", time: "2:20 PM" } },
    "Adoption 16": { team: "The Storm Dragons", house: "blue", zipline: { day: "Thursday", time: "3:00 PM" } },
    "Barn 24": { team: "The Storm Dragons", house: "blue", zipline: { day: "Friday", time: "2:20 PM" } },
    "FY 15": { team: "The Storm Dragons", house: "blue", zipline: { day: "Thursday", time: "3:20 PM" } },
    "FY 16": { team: "The Storm Dragons", house: "blue", zipline: { day: "Thursday", time: "3:20 PM" } },
    "Justification 27": { team: "The Storm Dragons", house: "blue", zipline: { day: "Wednesday", time: "4:20 PM" } },
    "Barn 18": { team: "The Montlions", house: "blue", zipline: { day: "Friday", time: "2:00 PM" } },
    "FY 2": { team: "The Montlions", house: "blue", zipline: { day: "Thursday", time: "3:40 PM" } },
    "Sanctification 34": { team: "The Montlions", house: "blue", zipline: { day: "Thursday", time: "3:40 PM" } },
    "Security 19": { team: "The Chevaliers", house: "blue", zipline: { day: "Tuesday", time: "3:40 PM" } },
    "Justification 30": { team: "The Chevaliers", house: "blue", zipline: { day: "Monday", time: "3:00 PM" } },
    "Salvation 7": { team: "Sons of Orleans", house: "blue", zipline: { day: "Tuesday", time: "2:00 PM" } },
    "Salvation 8": { team: "Sons of Orleans", house: "blue", zipline: { day: "Tuesday", time: "2:00 PM" } },
    
    // Red Team (House Crimson)
    "Adoption 18": { team: "Iron Oaks", house: "red", zipline: { day: "Tuesday", time: "3:00 PM" } },
    "FY 1": { team: "Iron Oaks", house: "red", zipline: { day: "Tuesday", time: "3:00 PM" } },
    "FY 5": { team: "Iron Oaks", house: "red", zipline: { day: "Monday", time: "2:40 PM" } },
    "FY 6": { team: "Iron Oaks", house: "red", zipline: { day: "Monday", time: "2:40 PM" } },
    "Salvation 2": { team: "Iron Oaks", house: "red", zipline: { day: "Monday", time: "3:00 PM" } },
    "FY 13": { team: "Red Cross Guard", house: "red", zipline: { day: "Tuesday", time: "4:20 PM" } },
    "FY 14": { team: "Red Cross Guard", house: "red", zipline: { day: "Tuesday", time: "4:20 PM" } },
    "Grace 24": { team: "Red Cross Guard", house: "red", zipline: { day: "Wednesday", time: "4:20 PM" } },
    "Redemption 22": { team: "Red Cross Guard", house: "red", zipline: { day: "Wednesday", time: "4:00 PM" } },
    "Sanctification 33": { team: "Red Cross Guard", house: "red", zipline: { day: "Thursday", time: "3:00 PM" } },
    "FY 3": { team: "Crownward", house: "red", zipline: { day: "Monday", time: "3:20 PM" } },
    "FY 4": { team: "Crownward", house: "red", zipline: { day: "Monday", time: "3:20 PM" } },
    "Justification 28": { team: "Crownward", house: "red", zipline: { day: "Wednesday", time: "3:40 PM" } },
    "Loops 5": { team: "Crownward", house: "red", zipline: { day: "Wednesday", time: "3:40 PM" } },
    "Salvation 3": { team: "Crownward", house: "red", zipline: { day: "Monday", time: "3:40 PM" } },
    "Salvation 4": { team: "Crownward", house: "red", zipline: { day: "Monday", time: "3:40 PM" } },
    "Barn 17": { team: "Lionhearts", house: "red", zipline: { day: "Thursday", time: "2:20 PM" } },
    "Barn 25": { team: "Lionhearts", house: "red", zipline: { day: "Friday", time: "2:20 PM" } },
    "Barn 27": { team: "Lionhearts", house: "red", zipline: { day: "Tuesday", time: "3:40 PM" } },
    "Redemption 21": { team: "Lionhearts", house: "red", zipline: { day: "Tuesday", time: "4:00 PM" } },
    "Salvation 9": { team: "Lionhearts", house: "red", zipline: { day: "Thursday", time: "2:20 PM" } },
    "Barn 21": { team: "Yeomen", house: "red", zipline: { day: "Wednesday", time: "3:20 PM" } },
    "Barn 26": { team: "Yeomen", house: "red", zipline: { day: "Thursday", time: "2:40 PM" } },
    "Barn 28": { team: "Yeomen", house: "red", zipline: { day: "Friday", time: "2:40 PM" } },
    "Grace 23": { team: "Yeomen", house: "red", zipline: { day: "Wednesday", time: "3:20 PM" } },
    "Sanctification 32": { team: "Yeomen", house: "red", zipline: { day: "Thursday", time: "2:40 PM" } },
    "FY 9": { team: "The Fire Drakes", house: "red", zipline: { day: "Monday", time: "4:00 PM" } },
    "FY 10": { team: "The Fire Drakes", house: "red", zipline: { day: "Monday", time: "4:00 PM" } },
    "Justification 29": { team: "The Fire Drakes", house: "red", zipline: { day: "Thursday", time: "2:00 PM" } },
    "Loops 3-4": { team: "The Fire Drakes", house: "red", zipline: { day: "Thursday", time: "2:00 PM" } },
    "Salvation 5": { team: "The Fire Drakes", house: "red", zipline: { day: "Monday", time: "4:20 PM" } },
    "Salvation 6": { team: "The Fire Drakes", house: "red", zipline: { day: "Monday", time: "4:20 PM" } }
};

// Team Competition Schedule
const competitionSchedule = {
    monday: {
        allCamp: {
            time: "11:00 AM",
            game: "Cabin Activities"
        },
        teamComps: [
            {
                time: "1:00 PM",
                game: "Squinney Ball",
                location: "Near The Rock",
                matchups: [
                    "Sons of Orleans vs. Crownward"
                ]
            },
            {
                game: "Citadel Smash",
                location: "Maze",
                matchups: [
                    "The Chevaliers vs. Red Cross Guard"
                ]
            },
            {
                game: "Banner Raid",
                location: "Mini Golf Field",
                matchups: [
                    "Fleurguard vs. Lionhearts"
                ]
            },
            {
                game: "Seats of the Roundtable",
                location: "Shaded area Near RV Park",
                matchups: [
                    "The Valiants vs. Iron Oaks"
                ]
            },
            {
                game: "BAJA",
                location: "Field East of the Rock",
                matchups: [
                    "The Montlions vs. Yeomen"
                ]
            },
            {
                game: "Pool Pinball",
                location: "Pool",
                matchups: [
                    "The Storm Dragons vs. The Fire Drakes"
                ]
            }
        ]
    },
    tuesday: {
        allCamp: {
            time: "11:00 AM",
            game: "Cavalry Siege"
        },
        teamComps: [
            {
                time: "1:00 PM",
                game: "Squinney Ball",
                location: "Near The Rock",
                matchups: [
                    "The Montlions vs. Red Cross Guard"
                ]
            },
            {
                game: "Citadel Smash",
                location: "Maze",
                matchups: [
                    "Sons of Orleans vs. Lionhearts"
                ]
            },
            {
                game: "Banner Raid",
                location: "Mini Golf Field",
                matchups: [
                    "The Chevaliers vs. Iron Oaks"
                ]
            },
            {
                game: "Seats of the Roundtable",
                location: "Shaded area Near RV Park",
                matchups: [
                    "Fleurguard vs. Yeomen"
                ]
            },
            {
                game: "BAJA",
                location: "Field East of the Rock",
                matchups: [
                    "The Storm Dragons vs. The Fire Drakes"
                ]
            },
            {
                game: "Pool Pinball",
                location: "Pool",
                matchups: [
                    "The Valiants vs. Crownward"
                ]
            }
        ]
    },
    wednesday: {
        allCamp: {
            time: "11:00 AM",
            game: "Chariot Trials"
        },
        teamComps: [
            {
                time: "1:00 PM",
                game: "Squinney Ball",
                location: "Near The Rock",
                matchups: [
                    "Fleurguard vs. The Fire Drakes"
                ]
            },
            {
                game: "Citadel Smash",
                location: "Maze",
                matchups: [
                    "The Valiants vs. Yeomen"
                ]
            },
            {
                game: "Banner Raid",
                location: "Mini Golf Field",
                matchups: [
                    "The Montlions vs. Crownward"
                ]
            },
            {
                game: "Seats of the Roundtable",
                location: "Shaded area Near RV Park",
                matchups: [
                    "The Storm Dragons vs. Red Cross Guard"
                ]
            },
            {
                game: "BAJA",
                location: "Field East of the Rock",
                matchups: [
                    "Sons of Orleans vs. Iron Oaks"
                ]
            },
            {
                game: "Pool Pinball",
                location: "Pool",
                matchups: [
                    "The Chevaliers vs. Lionhearts"
                ]
            }
        ]
    },
    thursday: {
        allCamp: {
            time: "11:00 AM",
            game: "The Color War"
        },
        teamComps: [
            {
                time: "1:00 PM",
                game: "Squinney Ball",
                location: "Near The Rock",
                matchups: [
                    "The Chevaliers vs. Iron Oaks"
                ]
            },
            {
                game: "Citadel Smash",
                location: "Maze",
                matchups: [
                    "The Storm Dragons vs. Crownward"
                ]
            },
            {
                game: "Banner Raid",
                location: "Mini Golf Field",
                matchups: [
                    "The Valiants vs. The Fire Drakes"
                ]
            },
            {
                game: "Seats of the Roundtable",
                location: "Shaded area Near RV Park",
                matchups: [
                    "The Montlions vs. Lionhearts"
                ]
            },
            {
                game: "BAJA",
                location: "Field East of the Rock",
                matchups: [
                    "Fleurguard vs. Red Cross Guard"
                ]
            },
            {
                game: "Pool Pinball",
                location: "Pool",
                matchups: [
                    "Sons of Orleans vs. Yeomen"
                ]
            }
        ]
    },
    friday: {
        allCamp: {
            time: "11:00 AM",
            game: "Quest for the Kingdom"
        },
        teamComps: [
            {
                time: "1:00 PM",
                game: "Championship Rounds",
                location: "Various",
                matchups: [
                    "Finals for each game type"
                ]
            }
        ]
    }
};

// Tournaments
const tournaments = {
    daily: ["Carpetball", "GAGA Ball"],
    monday: ["5v5 Soccer", "6v6 Speed Volleyball"],
    tuesday: ["7v7 Flag Football", "Archery"],
    wednesday: ["10v10 Dodgeball"],
    thursday: ["Afternoon Duos Disc Golf"],
    friday: ["3v3 Basketball", "6v6 Squinney Ball"]
};

// Daily Schedule Template
const dailySchedule = [
    { time: "7:00", event: "Good Morning (Cabin Clean up)", counselorOnly: false },
    { time: "7:15", event: "Coffee Shop Open till 8:00 a.m.", counselorOnly: false },
    { time: "7:55", event: "Counselor Meeting (Floor Hockey)", counselorOnly: true },
    { time: "8:00", event: "Waterfront Sign-Up @ Office", counselorOnly: false },
    { time: "8:15", event: "Breakfast", counselorOnly: false },
    { time: "9:00", event: "Chapel", counselorOnly: false },
    { time: "10:00", event: "Cabin Follow Up & Personal Devos", counselorOnly: false },
    { time: "11:00", event: "All Camp Activity - Meet in Chapel", counselorOnly: false },
    { time: "12:00", event: "Lunch", counselorOnly: false },
    { time: "1:00", event: "Team Competitions", counselorOnly: false },
    { time: "2:00", event: "Waterfront/Pool/Crafts/Free Time", counselorOnly: false },
    { time: "2:30", event: "Coffee Shop & Concessions (2:30 – 4:30)", counselorOnly: false },
    { time: "4:45", event: "Summit Seekers (Chapel)", counselorOnly: false },
    { time: "5:45", event: "Supper", counselorOnly: false },
    { time: "6:30", event: "Tournaments (Sign up by Activity Office)", counselorOnly: false },
    { time: "8:00", event: "Chapel", counselorOnly: false }
];
