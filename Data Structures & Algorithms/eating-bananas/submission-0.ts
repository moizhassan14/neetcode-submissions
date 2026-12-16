
class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let left: number = 1;
        let right: number = Math.max(...piles);

        while (left <= right) {
            const mid: number = left + Math.floor((right - left) / 2);

            let totalHours: number = 0;

            for (const pile of piles) {
                totalHours += Math.ceil(pile / mid);
            }

            if (totalHours > h) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return left;
    }
}