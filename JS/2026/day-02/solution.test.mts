import { describe, expect, test } from '@jest/globals';
import { solve, type Waypoint } from './solution.mts';

describe('solve', () => {
    test('should return 0 for empty input', () => {
        expect(solve([], 'r')).toBe(0);
    });

    const singleWaypointCases = [
        { program: ['r'], start: 'r', expected: 6 },
        { program: ['o'], start: 'r', expected: 1 },
        { program: ['y'], start: 'r', expected: 2 },
        { program: ['g'], start: 'r', expected: 3 },
        { program: ['b'], start: 'r', expected: 4 },
        { program: ['v'], start: 'r', expected: 5 },
    ] satisfies { program: Waypoint[]; start: Waypoint; expected: number }[];

    test.each(singleWaypointCases)('single waypoint program: $program, start: $start', ({ program, start, expected }) => {
        expect(solve(program, start)).toBe(expected);
    });

    const multiWaypointCases = [
        { program: ['o', 'b', 'b', 'v', 'b'], start: 'r', expected: 16 },
        { program: ['r', 'o', 'y', 'g', 'b', 'v'], start: 'r', expected: 11 },
        { program: ['v', 'b', 'g', 'y', 'o', 'r'], start: 'r', expected: 30 },
        { program: ['v', 'v', 'v', 'v', 'v', 'v'], start: 'r', expected: 35 },
        { program: ['v', 'r', 'o', 'y', 'g', 'b'], start: 'b', expected: 6 },
    ] satisfies { program: Waypoint[]; start: Waypoint; expected: number }[];

    test.each(multiWaypointCases)('multi waypoint program: $program, start: $start', ({ program, start, expected }) => {
        expect(solve(program, start)).toBe(expected);
    });
});
