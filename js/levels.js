const TILE_SIZE = 40;

function createLevel(id, start, exit, platforms, hazards, orbs) {
    return { id, start, exit, platforms, hazards, orbs };
}

// Helper to create simple floor and ceiling
function basicRoom() {
    return [
        [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50], // Floor
        [0, 0, 20 * TILE_SIZE, 30],             // Ceiling
    ];
}

export const levels = [
    // Level 1: Introduction - Simple pit with hazards
    {
        start: [2 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE + 5],
        platforms: [
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50], // Floor
            [0, 0, 20 * TILE_SIZE, 30],             // Ceiling
            [5 * TILE_SIZE, 7 * TILE_SIZE, 80, 30], // Middle Platform
            [12 * TILE_SIZE, 5 * TILE_SIZE, 80, 30], // Upper Platform
        ],
        hazards: [
            [7 * TILE_SIZE, 11 * TILE_SIZE - 20, 5 * TILE_SIZE, 20], // Pit Spikes
            [0, 30, 4 * TILE_SIZE, 20], // Ceiling spikes
        ],
        orbs: [
            [3 * TILE_SIZE, 9 * TILE_SIZE],
            [8 * TILE_SIZE, 3 * TILE_SIZE],
            [17 * TILE_SIZE, 10 * TILE_SIZE],
        ]
    },
    // Level 2: Gravity Gauntlet - Multiple shifts required
    {
        start: [1 * TILE_SIZE, 9 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 1 * TILE_SIZE + 5],
        platforms: [
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50], // Floor
            [0, 0, 20 * TILE_SIZE, 30],             // Ceiling
            [4 * TILE_SIZE, 6 * TILE_SIZE, 30, 4 * TILE_SIZE], // Column 1 (shorter)
            [10 * TILE_SIZE, 3 * TILE_SIZE, 30, 5 * TILE_SIZE], // Column 2 (starts lower, gap at top)
            [15 * TILE_SIZE, 5 * TILE_SIZE, 30, 5 * TILE_SIZE], // Column 3 (starts lower, gap at top)
        ],
        hazards: [
            [5 * TILE_SIZE, 11 * TILE_SIZE - 20, 3 * TILE_SIZE, 20], // Moved hazard away from spawn
            [12 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [17 * TILE_SIZE, 11 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
        ],
        orbs: [
            [2 * TILE_SIZE, 5 * TILE_SIZE],
            [7 * TILE_SIZE, 2 * TILE_SIZE],
            [13 * TILE_SIZE, 9 * TILE_SIZE],
        ]
    },
    // Level 3: Spike Corridor - Navigate through spike-filled passage
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 5 * TILE_SIZE + 5],
        platforms: [
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50], // Floor
            [0, 0, 20 * TILE_SIZE, 30],             // Ceiling
            [4 * TILE_SIZE, 7 * TILE_SIZE, 100, 30],
            [8 * TILE_SIZE, 4 * TILE_SIZE, 100, 30],
            [12 * TILE_SIZE, 7 * TILE_SIZE, 100, 30],
            [16 * TILE_SIZE, 4 * TILE_SIZE, 100, 30],
        ],
        hazards: [
            [0, 11 * TILE_SIZE - 20, 20 * TILE_SIZE, 20], // Full floor spikes
            [2 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [6 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [10 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [14 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
        ],
        orbs: [
            [5 * TILE_SIZE, 6 * TILE_SIZE],
            [9 * TILE_SIZE, 3 * TILE_SIZE],
            [13 * TILE_SIZE, 6 * TILE_SIZE],
            [17 * TILE_SIZE, 3 * TILE_SIZE],
        ]
    },
    // Level 4: The Tunnel of Death
    {
        start: [1 * TILE_SIZE, 6 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 6 * TILE_SIZE],
        platforms: [
            [0, 0, 20 * TILE_SIZE, 4.5 * TILE_SIZE], // Top block
            [0, 8.5 * TILE_SIZE, 20 * TILE_SIZE, 5 * TILE_SIZE], // Bottom block
        ],
        hazards: [
            [3 * TILE_SIZE, 4.5 * TILE_SIZE, 1.5 * TILE_SIZE, 20], // Ceiling spike
            [6 * TILE_SIZE, 8.5 * TILE_SIZE - 20, 1.5 * TILE_SIZE, 20], // Floor spike
            [9 * TILE_SIZE, 4.5 * TILE_SIZE, 1.5 * TILE_SIZE, 20], // Ceiling spike
            [12 * TILE_SIZE, 8.5 * TILE_SIZE - 20, 1.5 * TILE_SIZE, 20], // Floor spike
            [15 * TILE_SIZE, 4.5 * TILE_SIZE, 1.5 * TILE_SIZE, 20], // Ceiling spike
        ],
        orbs: [
            [4.5 * TILE_SIZE, 6.5 * TILE_SIZE],
            [10.5 * TILE_SIZE, 6.5 * TILE_SIZE],
            [16.5 * TILE_SIZE, 6.5 * TILE_SIZE],
        ]
    },
    // Level 5: Zig Zag Hell - Tight navigation
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 2 * TILE_SIZE],
        platforms: [
            ...basicRoom(),
            [4 * TILE_SIZE, 8 * TILE_SIZE, 12 * TILE_SIZE, 20],
            [4 * TILE_SIZE, 4 * TILE_SIZE, 12 * TILE_SIZE, 20],
        ],
        hazards: [
            [0, 11 * TILE_SIZE - 20, 3 * TILE_SIZE, 20],
            [16 * TILE_SIZE, 8 * TILE_SIZE, 20, 3 * TILE_SIZE],
            [4 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE],
            [17 * TILE_SIZE, 30, 3 * TILE_SIZE, 20],
        ],
        orbs: [
            [10 * TILE_SIZE, 9.5 * TILE_SIZE],
            [10 * TILE_SIZE, 5.5 * TILE_SIZE],
            [10 * TILE_SIZE, 2 * TILE_SIZE],
        ]
    },
    // Level 6: Spike City Extreme
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: basicRoom(),
        hazards: [
            [2 * TILE_SIZE, 11 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
            [5 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [8 * TILE_SIZE, 11 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
            [11 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [14 * TILE_SIZE, 11 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
            [17 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
        ],
        orbs: [
            [3.5 * TILE_SIZE, 5 * TILE_SIZE],
            [9.5 * TILE_SIZE, 5 * TILE_SIZE],
            [15.5 * TILE_SIZE, 5 * TILE_SIZE],
        ]
    },
    // Level 7: The Gap of Doom
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: [
            [0, 11 * TILE_SIZE, 6 * TILE_SIZE, 50],
            [14 * TILE_SIZE, 11 * TILE_SIZE, 6 * TILE_SIZE, 50],
            [0, 0, 20 * TILE_SIZE, 30],
            [8 * TILE_SIZE, 5 * TILE_SIZE, 4 * TILE_SIZE, 20], // Floating island
        ],
        hazards: [
            [6 * TILE_SIZE, 11 * TILE_SIZE, 8 * TILE_SIZE, 20], // Big pit
            [0, 30, 3 * TILE_SIZE, 20],
            [17 * TILE_SIZE, 30, 3 * TILE_SIZE, 20],
        ],
        orbs: [
            [10 * TILE_SIZE, 4 * TILE_SIZE],
            [10 * TILE_SIZE, 8 * TILE_SIZE],
        ]
    },
    // Level 8: Precision Challenge
    {
        start: [1 * TILE_SIZE, 5 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 5 * TILE_SIZE],
        platforms: [
            [0, 0, 20 * TILE_SIZE, 2 * TILE_SIZE],
            [0, 10 * TILE_SIZE, 20 * TILE_SIZE, 2 * TILE_SIZE],
            [4 * TILE_SIZE, 3 * TILE_SIZE, 20, 5 * TILE_SIZE],
            [8 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE],
            [12 * TILE_SIZE, 3 * TILE_SIZE, 20, 5 * TILE_SIZE],
            [16 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE],
        ],
        hazards: [
            [0, 2 * TILE_SIZE, 3 * TILE_SIZE, 20],
            [6 * TILE_SIZE, 10 * TILE_SIZE - 20, 1.5 * TILE_SIZE, 20],
            [10 * TILE_SIZE, 2 * TILE_SIZE, 1.5 * TILE_SIZE, 20],
            [14 * TILE_SIZE, 10 * TILE_SIZE - 20, 1.5 * TILE_SIZE, 20],
        ],
        orbs: [
            [6 * TILE_SIZE, 6 * TILE_SIZE],
            [10 * TILE_SIZE, 6 * TILE_SIZE],
            [14 * TILE_SIZE, 6 * TILE_SIZE],
        ]
    },
    // Level 9: The Cage (FIXED - removed blocking hazard)
    {
        start: [2 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [10 * TILE_SIZE, 6 * TILE_SIZE],
        platforms: [
            ...basicRoom(),
            [8 * TILE_SIZE, 4 * TILE_SIZE, 4 * TILE_SIZE, 20], // Top of cage
            [8 * TILE_SIZE, 8 * TILE_SIZE, 4 * TILE_SIZE, 20], // Bottom of cage
            [8 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE], // Left of cage
            [12 * TILE_SIZE - 20, 4 * TILE_SIZE, 20, 2 * TILE_SIZE], // Right top partial wall
        ],
        hazards: [
            [0, 11 * TILE_SIZE - 20, 6 * TILE_SIZE, 20], // Floor spikes left
            [14 * TILE_SIZE, 11 * TILE_SIZE - 20, 6 * TILE_SIZE, 20], // Floor spikes right
            [5 * TILE_SIZE, 30, 10 * TILE_SIZE, 20], // Ceiling spikes
        ],
        orbs: [
            [10 * TILE_SIZE, 2 * TILE_SIZE],
            [3 * TILE_SIZE, 5 * TILE_SIZE],
            [17 * TILE_SIZE, 5 * TILE_SIZE],
        ]
    },
    // Level 10: Stairway to Hell
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 2 * TILE_SIZE],
        platforms: [
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50],
            [0, 0, 20 * TILE_SIZE, 30],
            [4 * TILE_SIZE, 9 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [7 * TILE_SIZE, 7 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [10 * TILE_SIZE, 5 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [13 * TILE_SIZE, 3 * TILE_SIZE, 2 * TILE_SIZE, 20],
        ],
        hazards: [
            [0, 11 * TILE_SIZE - 20, 3 * TILE_SIZE, 20],
            [6 * TILE_SIZE, 9 * TILE_SIZE, 20, 2 * TILE_SIZE],
            [9 * TILE_SIZE, 7 * TILE_SIZE, 20, 2 * TILE_SIZE],
            [12 * TILE_SIZE, 5 * TILE_SIZE, 20, 2 * TILE_SIZE],
            [15 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
        ],
        orbs: [
            [5 * TILE_SIZE, 8 * TILE_SIZE],
            [8 * TILE_SIZE, 6 * TILE_SIZE],
            [11 * TILE_SIZE, 4 * TILE_SIZE],
            [14 * TILE_SIZE, 2 * TILE_SIZE],
        ]
    },
    // Level 11: Double Trouble Extreme
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: basicRoom(),
        hazards: [
            [3 * TILE_SIZE, 11 * TILE_SIZE - 20, 3 * TILE_SIZE, 20],
            [3 * TILE_SIZE, 30, 3 * TILE_SIZE, 20],
            [9 * TILE_SIZE, 11 * TILE_SIZE - 20, 3 * TILE_SIZE, 20],
            [9 * TILE_SIZE, 30, 3 * TILE_SIZE, 20],
            [15 * TILE_SIZE, 11 * TILE_SIZE - 20, 3 * TILE_SIZE, 20],
            [15 * TILE_SIZE, 30, 3 * TILE_SIZE, 20],
        ],
        orbs: [
            [1.5 * TILE_SIZE, 6 * TILE_SIZE],
            [7 * TILE_SIZE, 6 * TILE_SIZE],
            [13 * TILE_SIZE, 6 * TILE_SIZE],
            [18.5 * TILE_SIZE, 6 * TILE_SIZE],
        ]
    },
    // Level 12: Tight Squeeze Nightmare
    {
        start: [1 * TILE_SIZE, 6 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 6 * TILE_SIZE],
        platforms: [
            [0, 0, 20 * TILE_SIZE, 5 * TILE_SIZE],
            [0, 8 * TILE_SIZE, 20 * TILE_SIZE, 5 * TILE_SIZE],
        ],
        hazards: [
            // Alternating ceiling and floor spikes with gaps
            [3 * TILE_SIZE, 5 * TILE_SIZE, 30, 1 * TILE_SIZE],      // Ceiling spike
            [6 * TILE_SIZE, 7 * TILE_SIZE, 30, 1 * TILE_SIZE],      // Floor spike
            [9 * TILE_SIZE, 5 * TILE_SIZE, 30, 1 * TILE_SIZE],      // Ceiling spike
            [12 * TILE_SIZE, 7 * TILE_SIZE, 30, 1 * TILE_SIZE],     // Floor spike
            [15 * TILE_SIZE, 5 * TILE_SIZE, 30, 1 * TILE_SIZE],     // Ceiling spike
        ],
        orbs: [
            [4.5 * TILE_SIZE, 6.5 * TILE_SIZE],
            [10.5 * TILE_SIZE, 6.5 * TILE_SIZE],
            [16.5 * TILE_SIZE, 6.5 * TILE_SIZE],
        ]
    },
    // Level 13: The Drop Zone
    {
        start: [2 * TILE_SIZE, 2 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: [
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50],
            [0, 0, 20 * TILE_SIZE, 30],
            [0, 3 * TILE_SIZE, 4 * TILE_SIZE, 20], // Start platform
            [16 * TILE_SIZE, 9 * TILE_SIZE, 4 * TILE_SIZE, 20], // End platform
            [7 * TILE_SIZE, 6 * TILE_SIZE, 2 * TILE_SIZE, 20], // Mid floating 1
            [12 * TILE_SIZE, 4 * TILE_SIZE, 2 * TILE_SIZE, 20], // Mid floating 2
        ],
        hazards: [
            [4 * TILE_SIZE, 11 * TILE_SIZE - 20, 11.2 * TILE_SIZE, 20], // Big pit
            [4 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [10 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [14 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
        ],
        orbs: [
            [8 * TILE_SIZE, 5 * TILE_SIZE],
            [13 * TILE_SIZE, 3 * TILE_SIZE],
            [17 * TILE_SIZE, 5 * TILE_SIZE],
        ]
    },
    // Level 14: Pillars of Pain
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: [
            ...basicRoom(),
            [3 * TILE_SIZE, 30, 20, 9 * TILE_SIZE],
            [6 * TILE_SIZE, 11 * TILE_SIZE - 9 * TILE_SIZE, 20, 9 * TILE_SIZE],
            [9 * TILE_SIZE, 30, 20, 9 * TILE_SIZE],
            [12 * TILE_SIZE, 11 * TILE_SIZE - 9 * TILE_SIZE, 20, 9 * TILE_SIZE],
            [15 * TILE_SIZE, 30, 20, 9 * TILE_SIZE],
        ],
        hazards: [
            [0, 11 * TILE_SIZE - 20, 2.5 * TILE_SIZE, 20],
            [17.5 * TILE_SIZE, 11 * TILE_SIZE - 20, 2.5 * TILE_SIZE, 20],
            [4.5 * TILE_SIZE, 30, 1 * TILE_SIZE, 20],
            [10.5 * TILE_SIZE, 30, 1 * TILE_SIZE, 20],
        ],
        orbs: [
            [4.5 * TILE_SIZE, 6 * TILE_SIZE],
            [7.5 * TILE_SIZE, 6 * TILE_SIZE],
            [10.5 * TILE_SIZE, 6 * TILE_SIZE],
            [13.5 * TILE_SIZE, 6 * TILE_SIZE],
        ]
    },
    // Level 15: Upside Down Chaos
    {
        start: [2 * TILE_SIZE, 2 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 2 * TILE_SIZE],
        platforms: basicRoom(),
        hazards: [
            [4 * TILE_SIZE, 30, 3 * TILE_SIZE, 20], // Ceiling spikes
            [9 * TILE_SIZE, 30, 3 * TILE_SIZE, 20], // Ceiling spikes
            [14 * TILE_SIZE, 30, 3 * TILE_SIZE, 20], // Ceiling spikes
            [0, 11 * TILE_SIZE - 20, 4 * TILE_SIZE, 20], // Floor spikes
            [7 * TILE_SIZE, 11 * TILE_SIZE - 20, 4 * TILE_SIZE, 20], // Floor spikes
        ],
        orbs: [
            [2.5 * TILE_SIZE, 9 * TILE_SIZE],
            [8.5 * TILE_SIZE, 9 * TILE_SIZE],
            [14.5 * TILE_SIZE, 9 * TILE_SIZE],
        ]
    },
    // Level 16: The Box Prison
    {
        start: [10 * TILE_SIZE, 6 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 6 * TILE_SIZE],
        platforms: [
            [0, 0, 20 * TILE_SIZE, 30],
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50],
            [7 * TILE_SIZE, 5 * TILE_SIZE, 20, 4 * TILE_SIZE], // Left wall (shorter, starts lower)
            [13 * TILE_SIZE, 5 * TILE_SIZE, 20, 4 * TILE_SIZE], // Right wall (shorter, starts lower)
            [7 * TILE_SIZE, 9 * TILE_SIZE, 6 * TILE_SIZE, 20], // Bottom only - no top!
        ],
        hazards: [
            [0, 30, 6 * TILE_SIZE, 20],
            [14 * TILE_SIZE, 30, 6 * TILE_SIZE, 20],
            [0, 11 * TILE_SIZE - 20, 6 * TILE_SIZE, 20],
            [14 * TILE_SIZE, 11 * TILE_SIZE - 20, 6 * TILE_SIZE, 20],
        ],
        orbs: [
            [2 * TILE_SIZE, 6 * TILE_SIZE],
            [10 * TILE_SIZE, 6 * TILE_SIZE],
            [17 * TILE_SIZE, 6 * TILE_SIZE],
        ]
    },
    // Level 17: Leap of Faith Ultimate
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: [
            [0, 11 * TILE_SIZE, 3 * TILE_SIZE, 50],
            [17 * TILE_SIZE, 11 * TILE_SIZE, 3 * TILE_SIZE, 50],
            [0, 0, 20 * TILE_SIZE, 30],
            [8 * TILE_SIZE, 7 * TILE_SIZE, 3 * TILE_SIZE, 20], // Tiny floating platform
        ],
        hazards: [
            [3 * TILE_SIZE, 11 * TILE_SIZE, 14 * TILE_SIZE, 20], // Massive pit
            [0, 30, 7 * TILE_SIZE, 20],
            [12 * TILE_SIZE, 30, 8 * TILE_SIZE, 20],
        ],
        orbs: [
            [9.5 * TILE_SIZE, 6 * TILE_SIZE],
            [9.5 * TILE_SIZE, 2 * TILE_SIZE],
        ]
    },
    // Level 18: Gauntlet of Terror
    {
        start: [1 * TILE_SIZE, 6 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 6 * TILE_SIZE],
        platforms: [
            [0, 0, 20 * TILE_SIZE, 1.5 * TILE_SIZE],
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 2 * TILE_SIZE],
        ],
        hazards: [
            [2 * TILE_SIZE, 1.5 * TILE_SIZE, 1.5 * TILE_SIZE, 20],
            [4 * TILE_SIZE, 11 * TILE_SIZE - 20, 1.5 * TILE_SIZE, 20],
            [6 * TILE_SIZE, 1.5 * TILE_SIZE, 1.5 * TILE_SIZE, 20],
            [8 * TILE_SIZE, 11 * TILE_SIZE - 20, 1.5 * TILE_SIZE, 20],
            [10 * TILE_SIZE, 1.5 * TILE_SIZE, 1.5 * TILE_SIZE, 20],
            [12 * TILE_SIZE, 11 * TILE_SIZE - 20, 1.5 * TILE_SIZE, 20],
            [14 * TILE_SIZE, 1.5 * TILE_SIZE, 1.5 * TILE_SIZE, 20],
            [16 * TILE_SIZE, 11 * TILE_SIZE - 20, 1.5 * TILE_SIZE, 20],
        ],
        orbs: [
            [3 * TILE_SIZE, 6 * TILE_SIZE],
            [9 * TILE_SIZE, 6 * TILE_SIZE],
            [15 * TILE_SIZE, 6 * TILE_SIZE],
        ]
    },
    // Level 19: The Maze of Madness
    {
        start: [1 * TILE_SIZE, 2 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: [
            ...basicRoom(),
            [3 * TILE_SIZE, 0, 20, 9 * TILE_SIZE],
            [6 * TILE_SIZE, 3 * TILE_SIZE, 20, 9 * TILE_SIZE],
            [9 * TILE_SIZE, 0, 20, 9 * TILE_SIZE],
            [12 * TILE_SIZE, 3 * TILE_SIZE, 20, 9 * TILE_SIZE],
            [15 * TILE_SIZE, 0, 20, 9 * TILE_SIZE],
        ],
        hazards: [
            [1 * TILE_SIZE, 30, 1.5 * TILE_SIZE, 20],
            [4.5 * TILE_SIZE, 11 * TILE_SIZE - 20, 1 * TILE_SIZE, 20],
            [7.5 * TILE_SIZE, 30, 1 * TILE_SIZE, 20],
            [10.5 * TILE_SIZE, 11 * TILE_SIZE - 20, 1 * TILE_SIZE, 20],
            [13.5 * TILE_SIZE, 30, 1 * TILE_SIZE, 20],
            [16.5 * TILE_SIZE, 11 * TILE_SIZE - 20, 1.5 * TILE_SIZE, 20],
        ],
        orbs: [
            [1.5 * TILE_SIZE, 9 * TILE_SIZE],
            [4.5 * TILE_SIZE, 2 * TILE_SIZE],
            [7.5 * TILE_SIZE, 9 * TILE_SIZE],
            [10.5 * TILE_SIZE, 2 * TILE_SIZE],
            [13.5 * TILE_SIZE, 9 * TILE_SIZE],
        ]
    },
    // Level 20: The Final Escape
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 2 * TILE_SIZE],
        platforms: [
            ...basicRoom(),
            [4 * TILE_SIZE, 8 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [8 * TILE_SIZE, 6 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [12 * TILE_SIZE, 4 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [16 * TILE_SIZE, 2 * TILE_SIZE, 2 * TILE_SIZE, 20],
        ],
        hazards: [
            [0, 11 * TILE_SIZE - 20, 3 * TILE_SIZE, 20],
            [6 * TILE_SIZE, 8 * TILE_SIZE, 20, 3 * TILE_SIZE],
            [10 * TILE_SIZE, 6 * TILE_SIZE, 20, 2 * TILE_SIZE],
            [14 * TILE_SIZE, 4 * TILE_SIZE, 20, 2 * TILE_SIZE],
            [0, 30, 3 * TILE_SIZE, 20],
            [6 * TILE_SIZE, 30, 3 * TILE_SIZE, 20],
            [11 * TILE_SIZE, 30, 3 * TILE_SIZE, 20],
            [17 * TILE_SIZE, 11 * TILE_SIZE - 20, 3 * TILE_SIZE, 20],
        ],
        orbs: [
            [2 * TILE_SIZE, 5 * TILE_SIZE],
            [5 * TILE_SIZE, 7 * TILE_SIZE],
            [9 * TILE_SIZE, 5 * TILE_SIZE],
            [13 * TILE_SIZE, 3 * TILE_SIZE],
            [17 * TILE_SIZE, 5 * TILE_SIZE],
            [10 * TILE_SIZE, 10 * TILE_SIZE],
        ]
    }
];
