export const WAYPOINTS = ['r', 'o', 'y', 'g', 'b', 'v'] as const;
export type Waypoint = (typeof WAYPOINTS)[number];

export function solve(program: Waypoint[], start: Waypoint): number {
    const waypoints: Waypoint[] = ['r', 'o', 'y', 'g', 'b', 'v'];

    let currentWaypointIndex = (() => {
        switch (start) {
            case 'r':
                return 0;
            case 'o':
                return 1;
            case 'y':
                return 2;
            case 'g':
                return 3;
            case 'b':
                return 4;
            case 'v':
                return 5;
        }
    })();

    let distanceTravelled = 0;
    let programCounter = 0;

    while (programCounter < program.length) {
        distanceTravelled += 1;
        currentWaypointIndex = (currentWaypointIndex + 1) % waypoints.length;

        if (waypoints[currentWaypointIndex] === program[programCounter]) {
            programCounter++;
        }
    }

    return distanceTravelled;
}
