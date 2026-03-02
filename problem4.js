// Problem 4: Merge Intervals
// Difficulty: Medium

// Given an array of intervals where intervals[i] = [start, end], merge all overlapping intervals and return an array of the non-overlapping intervals.

// Examples:

// Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
// Output: [[1,6],[8,10],[15,18]]
// Explanation: [1,3] and [2,6] overlap, so merge them into [1,6]

// Input: intervals = [[1,4],[4,5]]
// Output: [[1,5]]
// Explanation: [1,4] and [4,5] overlap (end of one equals start of another)

function marge(intervals){
    if (!intervals.length)
        return [];

    intervals.sort((a,b) => a[0]-b[0]);

    const marged=[intervals[0]];

    for(let i=1; i<intervals.length;i++){
        const current=intervals[i];
        const marges=marged[marged.length-1];

        if (current[0]<=marges[1]){
            marges[1] = Math.max(marges[1], current[1]);
        }
        else{
            marged.push(current);
        }
    }
    return marged;
}

console.log(marge([[1,3],[2,6],[8,10],[15,18]]));