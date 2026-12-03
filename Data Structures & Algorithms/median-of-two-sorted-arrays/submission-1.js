class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        if (nums1.length > nums2.length) {
            [nums1, nums2] = [nums2, nums1];
        }

        const m = nums1.length;
        const n = nums2.length;
        const half = Math.floor((m + n + 1) / 2); // size of the left half

        let lo = 0;
        let hi = m; // i can range from 0 to m (inclusive)

        while (lo <= hi) {
            const i = Math.floor((lo + hi) / 2); // elements taken from nums1
            const j = half - i; // elements taken from nums2

            // Elements adjacent to the cut, with sentinels for missing ones
            const left1 = i > 0 ? nums1[i - 1] : -Infinity;
            const right1 = i < m ? nums1[i] : Infinity;
            const left2 = j > 0 ? nums2[j - 1] : -Infinity;
            const right2 = j < n ? nums2[j] : Infinity;

            if (left1 <= right2 && left2 <= right1) {
                const maxLeft = Math.max(left1, left2);
                if ((m + n) % 2 === 1) {
                    return maxLeft;
                }
                const minRight = Math.min(right1, right2);
                return (maxLeft + minRight) / 2;
            } else if (left1 > right2) {
                hi = i - 1; // took too many from nums1
            } else {
                lo = i + 1; // took too few from nums1 (left2 > right1)
            }
        }

    }
}
