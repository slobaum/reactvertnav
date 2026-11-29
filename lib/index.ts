export function add(...input: number[]) {
    return input.reduce((sum, next) => sum + next, 0);
};
