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
    // Level 1: Basic shift, simple pit.
    {
        start: [2 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE + 5],
        platforms: [
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50], // Floor
            [0, 4 * TILE_SIZE, 8 * TILE_SIZE, 30],  // Ceiling Platform 1
            [12 * TILE_SIZE, 4 * TILE_SIZE, 8 * TILE_SIZE, 30], // Ceiling Platform 2
            [5 * TILE_SIZE, 7 * TILE_SIZE, 100, 30], // Middle Platform
        ],
        hazards: [
            [8 * TILE_SIZE, 11 * TILE_SIZE - 20, 4 * TILE_SIZE, 20], // Pit Spikes
        ],
        orbs: [
            [3 * TILE_SIZE, 10 * TILE_SIZE],
            [10 * TILE_SIZE, 3 * TILE_SIZE],
            [17 * TILE_SIZE, 10 * TILE_SIZE],
        ]
    },
    // Level 2: Multiple shifts, vertical column.
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 1 * TILE_SIZE + 5],
        platforms: [
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50], // Floor
            [0, 0, 20 * TILE_SIZE, 30],             // Ceiling
            [4 * TILE_SIZE, 7 * TILE_SIZE, 30, 4 * TILE_SIZE], // Column 1
            [15 * TILE_SIZE, 0, 30, 8 * TILE_SIZE], // Column 2
            [6 * TILE_SIZE, 4 * TILE_SIZE, 100, 30], // Floating Platform
        ],
        hazards: [
            [0, 11 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
            [17 * TILE_SIZE, 11 * TILE_SIZE - 20, 3 * TILE_SIZE, 20],
            [0, 30, 20 * TILE_SIZE, 20], // Ceiling spikes
        ],
        orbs: [
            [1 * TILE_SIZE, 7 * TILE_SIZE],
            [16 * TILE_SIZE, 9 * TILE_SIZE],
            [8 * TILE_SIZE, 3 * TILE_SIZE],
        ]
    },
    // Level 3: Final challenge (Original)
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 5 * TILE_SIZE + 5],
        platforms: [
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50], // Floor
            [0, 0, 20 * TILE_SIZE, 30],             // Ceiling
            [4 * TILE_SIZE, 8 * TILE_SIZE, 100, 30],
            [8 * TILE_SIZE, 4 * TILE_SIZE, 100, 30],
            [12 * TILE_SIZE, 8 * TILE_SIZE, 100, 30],
            [16 * TILE_SIZE, 4 * TILE_SIZE, 100, 30],
        ],
        hazards: [
            [0, 11 * TILE_SIZE - 20, 20 * TILE_SIZE, 20], // Full floor spikes
        ],
        orbs: [
            [5 * TILE_SIZE, 7 * TILE_SIZE],
            [9 * TILE_SIZE, 3 * TILE_SIZE],
            [13 * TILE_SIZE, 7 * TILE_SIZE],
            [17 * TILE_SIZE, 3 * TILE_SIZE],
        ]
    },
    // Level 4: The Tunnel
    {
        start: [1 * TILE_SIZE, 6 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 6 * TILE_SIZE],
        platforms: [
            [0, 0, 20 * TILE_SIZE, 5 * TILE_SIZE], // Top block
            [0, 8 * TILE_SIZE, 20 * TILE_SIZE, 5 * TILE_SIZE], // Bottom block
        ],
        hazards: [
            [5 * TILE_SIZE, 5 * TILE_SIZE, 2 * TILE_SIZE, 20], // Ceiling spike
            [10 * TILE_SIZE, 8 * TILE_SIZE - 20, 2 * TILE_SIZE, 20], // Floor spike
            [15 * TILE_SIZE, 5 * TILE_SIZE, 2 * TILE_SIZE, 20], // Ceiling spike
        ],
        orbs: [
            [6 * TILE_SIZE, 6.5 * TILE_SIZE],
            [11 * TILE_SIZE, 6.5 * TILE_SIZE],
            [16 * TILE_SIZE, 6.5 * TILE_SIZE],
        ]
    },
    // Level 5: Zig Zag
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 2 * TILE_SIZE],
        platforms: [
            ...basicRoom(),
            [5 * TILE_SIZE, 8 * TILE_SIZE, 10 * TILE_SIZE, 20],
            [5 * TILE_SIZE, 4 * TILE_SIZE, 10 * TILE_SIZE, 20],
        ],
        hazards: [],
        orbs: [
            [10 * TILE_SIZE, 9 * TILE_SIZE],
            [10 * TILE_SIZE, 5 * TILE_SIZE],
            [10 * TILE_SIZE, 2 * TILE_SIZE],
        ]
    },
    // Level 6: Spike City
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: basicRoom(),
        hazards: [
            [3 * TILE_SIZE, 11 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
            [6 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [9 * TILE_SIZE, 11 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
            [12 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [15 * TILE_SIZE, 11 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
        ],
        orbs: [
            [4 * TILE_SIZE, 5 * TILE_SIZE],
            [10 * TILE_SIZE, 5 * TILE_SIZE],
            [16 * TILE_SIZE, 5 * TILE_SIZE],
        ]
    },
    // Level 7: The Gap
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: [
            [0, 11 * TILE_SIZE, 8 * TILE_SIZE, 50],
            [12 * TILE_SIZE, 11 * TILE_SIZE, 8 * TILE_SIZE, 50],
            [0, 0, 20 * TILE_SIZE, 30],
        ],
        hazards: [
            [8 * TILE_SIZE, 11 * TILE_SIZE, 4 * TILE_SIZE, 20], // Pit
        ],
        orbs: [
            [10 * TILE_SIZE, 5 * TILE_SIZE],
        ]
    },
    // Level 8: Precision
    {
        start: [1 * TILE_SIZE, 5 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 5 * TILE_SIZE],
        platforms: [
            [0, 0, 20 * TILE_SIZE, 2 * TILE_SIZE],
            [0, 10 * TILE_SIZE, 20 * TILE_SIZE, 2 * TILE_SIZE],
            [5 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE],
            [10 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE],
            [15 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE],
        ],
        hazards: [],
        orbs: [
            [7.5 * TILE_SIZE, 6 * TILE_SIZE],
            [12.5 * TILE_SIZE, 6 * TILE_SIZE],
        ]
    },
    // Level 9: The Cage
    {
        start: [2 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [10 * TILE_SIZE, 6 * TILE_SIZE],
        platforms: [
            ...basicRoom(),
            [8 * TILE_SIZE, 4 * TILE_SIZE, 4 * TILE_SIZE, 20], // Top of cage
            [8 * TILE_SIZE, 8 * TILE_SIZE, 4 * TILE_SIZE, 20], // Bottom of cage
            [8 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE], // Left of cage
            // Right is open
        ],
        hazards: [
            [12 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE], // Spike wall right
        ],
        orbs: [
            [10 * TILE_SIZE, 2 * TILE_SIZE],
            [10 * TILE_SIZE, 10 * TILE_SIZE],
        ]
    },
    // Level 10: Stairway
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 2 * TILE_SIZE],
        platforms: [
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50],
            [0, 0, 20 * TILE_SIZE, 30],
            [5 * TILE_SIZE, 9 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [8 * TILE_SIZE, 7 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [11 * TILE_SIZE, 5 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [14 * TILE_SIZE, 3 * TILE_SIZE, 2 * TILE_SIZE, 20],
        ],
        hazards: [],
        orbs: [
            [6 * TILE_SIZE, 8 * TILE_SIZE],
            [9 * TILE_SIZE, 6 * TILE_SIZE],
            [12 * TILE_SIZE, 4 * TILE_SIZE],
        ]
    },
    // Level 11: Double Trouble
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: basicRoom(),
        hazards: [
            [5 * TILE_SIZE, 11 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
            [5 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
            [12 * TILE_SIZE, 11 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
            [12 * TILE_SIZE, 30, 2 * TILE_SIZE, 20],
        ],
        orbs: [
            [8.5 * TILE_SIZE, 6 * TILE_SIZE],
            [15.5 * TILE_SIZE, 6 * TILE_SIZE],
        ]
    },
    // Level 12: Tight Squeeze
    {
        start: [1 * TILE_SIZE, 6 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 6 * TILE_SIZE],
        platforms: [
            [0, 0, 20 * TILE_SIZE, 5.5 * TILE_SIZE],
            [0, 7.5 * TILE_SIZE, 20 * TILE_SIZE, 5 * TILE_SIZE],
        ],
        hazards: [
            [5 * TILE_SIZE, 5.5 * TILE_SIZE, 20, 2 * TILE_SIZE], // Pillar hazard
            [10 * TILE_SIZE, 5.5 * TILE_SIZE, 20, 2 * TILE_SIZE],
            [15 * TILE_SIZE, 5.5 * TILE_SIZE, 20, 2 * TILE_SIZE],
        ],
        orbs: [
            [7.5 * TILE_SIZE, 6.5 * TILE_SIZE],
            [12.5 * TILE_SIZE, 6.5 * TILE_SIZE],
        ]
    },
    // Level 13: The Drop
    {
        start: [2 * TILE_SIZE, 2 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: [
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50],
            [0, 0, 20 * TILE_SIZE, 30],
            [0, 3 * TILE_SIZE, 4 * TILE_SIZE, 20], // Start platform
            [16 * TILE_SIZE, 9 * TILE_SIZE, 4 * TILE_SIZE, 20], // End platform
        ],
        hazards: [
            [5 * TILE_SIZE, 11 * TILE_SIZE - 20, 10 * TILE_SIZE, 20], // Big pit
        ],
        orbs: [
            [10 * TILE_SIZE, 5 * TILE_SIZE],
        ]
    },
    // Level 14: Pillars
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: [
            ...basicRoom(),
            [4 * TILE_SIZE, 30, 20, 8 * TILE_SIZE],
            [8 * TILE_SIZE, 11 * TILE_SIZE - 8 * TILE_SIZE, 20, 8 * TILE_SIZE],
            [12 * TILE_SIZE, 30, 20, 8 * TILE_SIZE],
            [16 * TILE_SIZE, 11 * TILE_SIZE - 8 * TILE_SIZE, 20, 8 * TILE_SIZE],
        ],
        hazards: [],
        orbs: [
            [6 * TILE_SIZE, 6 * TILE_SIZE],
            [10 * TILE_SIZE, 6 * TILE_SIZE],
            [14 * TILE_SIZE, 6 * TILE_SIZE],
        ]
    },
    // Level 15: Upside Down
    {
        start: [2 * TILE_SIZE, 2 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 2 * TILE_SIZE],
        platforms: basicRoom(),
        hazards: [
            [4 * TILE_SIZE, 30, 12 * TILE_SIZE, 20], // Ceiling spikes
        ],
        orbs: [
            [6 * TILE_SIZE, 10 * TILE_SIZE],
            [10 * TILE_SIZE, 10 * TILE_SIZE],
            [14 * TILE_SIZE, 10 * TILE_SIZE],
        ]
    },
    // Level 16: The Box
    {
        start: [10 * TILE_SIZE, 6 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 6 * TILE_SIZE],
        platforms: [
            [0, 0, 20 * TILE_SIZE, 30],
            [0, 11 * TILE_SIZE, 20 * TILE_SIZE, 50],
            [8 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE], // Left
            [12 * TILE_SIZE, 4 * TILE_SIZE, 20, 4 * TILE_SIZE], // Right
            [8 * TILE_SIZE, 4 * TILE_SIZE, 4 * TILE_SIZE, 20], // Top
            [8 * TILE_SIZE, 8 * TILE_SIZE, 4 * TILE_SIZE, 20], // Bottom
        ],
        hazards: [],
        orbs: [
            [2 * TILE_SIZE, 6 * TILE_SIZE],
            [10 * TILE_SIZE, 6 * TILE_SIZE],
        ]
    },
    // Level 17: Leap of Faith
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: [
            [0, 11 * TILE_SIZE, 4 * TILE_SIZE, 50],
            [16 * TILE_SIZE, 11 * TILE_SIZE, 4 * TILE_SIZE, 50],
            [0, 0, 20 * TILE_SIZE, 30],
        ],
        hazards: [
            [4 * TILE_SIZE, 11 * TILE_SIZE, 12 * TILE_SIZE, 20], // Huge pit
        ],
        orbs: [
            [10 * TILE_SIZE, 2 * TILE_SIZE],
        ]
    },
    // Level 18: Gauntlet
    {
        start: [1 * TILE_SIZE, 6 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 6 * TILE_SIZE],
        platforms: [
            [0, 0, 20 * TILE_SIZE, 2 * TILE_SIZE],
            [0, 10 * TILE_SIZE, 20 * TILE_SIZE, 2 * TILE_SIZE],
        ],
        hazards: [
            [3 * TILE_SIZE, 2 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [6 * TILE_SIZE, 10 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
            [9 * TILE_SIZE, 2 * TILE_SIZE, 2 * TILE_SIZE, 20],
            [12 * TILE_SIZE, 10 * TILE_SIZE - 20, 2 * TILE_SIZE, 20],
            [15 * TILE_SIZE, 2 * TILE_SIZE, 2 * TILE_SIZE, 20],
        ],
        orbs: [
            [4 * TILE_SIZE, 6 * TILE_SIZE],
            [10 * TILE_SIZE, 6 * TILE_SIZE],
            [16 * TILE_SIZE, 6 * TILE_SIZE],
        ]
    },
    // Level 19: The Maze
    {
        start: [1 * TILE_SIZE, 2 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: [
            ...basicRoom(),
            [4 * TILE_SIZE, 0, 20, 8 * TILE_SIZE],
            [8 * TILE_SIZE, 4 * TILE_SIZE, 20, 8 * TILE_SIZE],
            [12 * TILE_SIZE, 0, 20, 8 * TILE_SIZE],
            [16 * TILE_SIZE, 4 * TILE_SIZE, 20, 8 * TILE_SIZE],
        ],
        hazards: [],
        orbs: [
            [2 * TILE_SIZE, 10 * TILE_SIZE],
            [6 * TILE_SIZE, 2 * TILE_SIZE],
            [10 * TILE_SIZE, 10 * TILE_SIZE],
            [14 * TILE_SIZE, 2 * TILE_SIZE],
        ]
    },
    // Level 20: Victory Lap
    {
        start: [1 * TILE_SIZE, 10 * TILE_SIZE],
        exit: [18 * TILE_SIZE, 10 * TILE_SIZE],
        platforms: basicRoom(),
        hazards: [],
        orbs: [
            [2 * TILE_SIZE, 6 * TILE_SIZE],
            [4 * TILE_SIZE, 4 * TILE_SIZE],
            [6 * TILE_SIZE, 2 * TILE_SIZE],
            [8 * TILE_SIZE, 4 * TILE_SIZE],
            [10 * TILE_SIZE, 6 * TILE_SIZE],
            [12 * TILE_SIZE, 8 * TILE_SIZE],
            [14 * TILE_SIZE, 6 * TILE_SIZE],
            [16 * TILE_SIZE, 4 * TILE_SIZE],
        ]
    }
];
