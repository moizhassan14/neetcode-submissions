class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const rows:number=matrix.length;
        const cols:number=matrix[0].length;

        let left:number=0;
        let right:number=rows*cols-1;
        while(left<=right){
            const mid = left + Math.floor((right - left) / 2);
            const row=Math.floor(mid/cols);
            const col=mid%cols;
            const current=matrix[row][col];
            if(current === target){
                return true;
            }else if(current<target){
                left=mid+1;
            }else{
                right=mid-1;
            }
        }
        return false;
    }
}
