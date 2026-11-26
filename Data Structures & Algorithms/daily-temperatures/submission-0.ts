class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        let result:number[]=new Array(temperatures.length).fill(0);
        let stack:number[]=[];
        for(let today=0;today<temperatures.length;today++){
            let currentTemperature:number=temperatures[today];
            while(stack.length>0 && currentTemperature>temperatures[stack[stack.length-1]]){
                let waitingDay:number= stack.pop();
                result[waitingDay]=today-waitingDay;
            }
            stack.push(today);
        }
    return result;
    }
}
