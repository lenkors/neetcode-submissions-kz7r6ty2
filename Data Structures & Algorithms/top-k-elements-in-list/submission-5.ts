class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        if (nums.length <= 1) return nums;

        const list = new Map<number, number>();
        const buckets:number[][] = Array.from({ length: nums.length + 1 }, () => []);
        const result:number[] = [];

        for (let i = 0; i < nums.length; i++) {
            list.set(nums[i], (list.has(nums[i]) ? (list.get(nums[i]) ?? 0) + 1 : 1))
        };

        list.forEach((count, key) => {
            buckets[count].push(key);
        });

        for (let i = buckets.length - 1; i >= 0; i--) {
            if (buckets[i].length && result.length < k) {
                let x = 0;
                while(x < buckets[i].length) {
                    if (result.length < k) result.push(buckets[i][x]);
                    x++;
                }
            };
        }

        return result;
    }   
}