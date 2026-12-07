export const WAYPOINTS = ['r', 'o', 'y', 'g', 'b', 'v'] as const;
export type Waypoint = (typeof WAYPOINTS)[number];

export function rearrangeForDistance(program: Waypoint[], start: Waypoint): void {
    const histogram = new Map<Waypoint, number>();
    for (const waypoint of program) {
        histogram.set(waypoint, (histogram.get(waypoint) || 0) + 1);
    }

    const waypointIndex = WAYPOINTS.findIndex((value) => value === start);
    let programIndex = 0;

    const waypointTraversal = [
        ...WAYPOINTS.slice(0, waypointIndex + 1).reverse(),
        ...WAYPOINTS.slice(waypointIndex + 1).reverse()
    ];

    for (const waypoint of waypointTraversal) {
        const count = histogram.get(waypoint) ?? 0;
        for (let i = 0; i < count; i++) {
            program[programIndex++] = waypoint;
        }
    }
}

export function solve(program: Waypoint[], start: Waypoint): number {
    let currentWaypointIndex = WAYPOINTS.findIndex((value) => value === start);
    let distanceTravelled = 0;
    let programCounter = 0;

    while (programCounter < program.length) {
        distanceTravelled += 1;
        currentWaypointIndex = (currentWaypointIndex + 1) % WAYPOINTS.length;

        if (WAYPOINTS[currentWaypointIndex] === program[programCounter]) {
            programCounter++;
        }
    }

    return distanceTravelled;
}
