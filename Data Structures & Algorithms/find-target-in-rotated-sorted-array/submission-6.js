class Solution {
  search(nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);

      if (nums[mid] === target) return mid;

      // At least one half is always sorted. Find out which one.
      const leftHalfIsSorted = nums[left] <= nums[mid];

      if (leftHalfIsSorted) {
        const targetIsInLeftHalf = nums[left] <= target && target < nums[mid];
        if (targetIsInLeftHalf) right = mid - 1;
        else left = mid + 1;
      } else {
        const targetIsInRightHalf = nums[mid] < target && target <= nums[right];
        if (targetIsInRightHalf) left = mid + 1;
        else right = mid - 1;
      }
    }

    return -1;
  }
}