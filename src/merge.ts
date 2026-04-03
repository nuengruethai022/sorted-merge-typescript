export function merge(
    c1: number[],
    c2: number[],
    c3: number[],
  ): number[] {
   
    const arr1 = [...c1].reverse();
  
    let i = 0;
    let j = 0;
    let k = 0;
  
    const result: number[] = [];
  
    while (i < arr1.length || j < c2.length || k < c3.length) {
      const val1 = i < arr1.length ? arr1[i] : Infinity;
      const val2 = j < c2.length ? c2[j] : Infinity;
      const val3 = k < c3.length ? c3[k] : Infinity;
  
      const min = Math.min(val1, val2, val3);
  
      result.push(min);
  
      if (min === val1) i++;
      else if (min === val2) j++;
      else k++;
    }
  
    return result;
  }