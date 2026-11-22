/** A bounded, process-local fixed window. Cold starts and separate instances have independent counters. */
export function fixedWindow(limit:number,duration:number,maxEntries=512,now=Date.now) {
  const counters=new Map<string,{count:number;until:number}>();
  return (key:string) => {
    const time=now();
    const current=counters.get(key);
    if(current && current.until>time){
      if(current.count>=limit)return false;
      current.count++;
      return true;
    }
    if(counters.size>=maxEntries){
      for(const [id,entry] of counters)if(entry.until<=time)counters.delete(id);
      if(counters.size>=maxEntries)return false;
    }
    counters.set(key,{count:1,until:time+duration});
    return true;
  };
}

export function visitorKey(request:Request) {
  return request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim().slice(0,64)||"unknown";
}
