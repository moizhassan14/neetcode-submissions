class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const cars=position.map((pos,i)=>({
            position:pos,
            timeToTarget:(target-pos)/speed[i]
        })).sort((a,b)=>b.position-a.position);
        let fleet:number=0;
        let lastfleetTime:number=0;
        for(const car of cars){
            if(car.timeToTarget>lastfleetTime){
                fleet++;
                lastfleetTime=car.timeToTarget;
            }
        }
        return fleet;
    }
}
