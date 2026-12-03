class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights: number[]): number {
        const increasingIndex:number[]=[];
        let largestArea:number=0;
        for(let index=0;index<=heights.length;index++){
            let currentHeight:number=index===heights.length ? 0: heights[index];
            while(increasingIndex.length>0 && heights[increasingIndex[increasingIndex.length-1]]>currentHeight){
                const height:number=heights[increasingIndex.pop()!];
                const leftBoundary:number=increasingIndex.length>0?increasingIndex[increasingIndex.length-1]:-1;
                const width:number=index-leftBoundary-1;
                const area:number=height*width;
                largestArea=Math.max(largestArea,area);
            }
            if(index<heights.length){
                increasingIndex.push(index);
            }
        }
        return largestArea;
    }
}
