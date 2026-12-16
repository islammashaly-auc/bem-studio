// A length-prefixed JSON manifest followed by the original numeric array bytes.
// Keeping the hourly daylight matrix binary avoids creating millions of JSON keys.
const types = new Map([Float32Array, Float64Array, Uint8Array, Uint16Array, Uint32Array,
  Int8Array, Int16Array, Int32Array, Uint8ClampedArray].map(type => [type.name,type]));
const signature = 'ENVRUN01';
export function packRun(run) {
  const parts = [];
  let offset = 0;
  const json = JSON.stringify(run, (_key,value) => {
    if (!ArrayBuffer.isView(value)) return value;
    const type=value.constructor.name;
    if (!types.has(type)) throw Error('Unsupported result array');
    const item={runArray:type,offset,length:value.length};
    parts.push(value); offset+=value.byteLength;
    return item;
  });
  const manifest=new TextEncoder().encode(json);
  const size=new Uint8Array(4);
  new DataView(size.buffer).setUint32(0,manifest.length,true);
  return new Blob([signature,size,manifest,...parts],{type:'application/octet-stream'});
}

export async function unpackRun(file) {
  const header=await file.slice(0,12).arrayBuffer();
  if (header.byteLength!==12 || new TextDecoder().decode(header.slice(0,8))!==signature) throw Error('Choose an ENV Studio .envrun file');
  const start=12+new DataView(header).getUint32(8,true);
  if (start>file.size) throw Error('Incomplete run file');
  const arrays=[];
  const references=new WeakMap();
  let next=0;
  const run=JSON.parse(await file.slice(12,start).text(),(key,value)=>{
    if (['__proto__','prototype','constructor'].includes(key)) throw Error('Invalid run field');
    if (!value || typeof value!=='object' || !Object.hasOwn(value,'runArray')) return value;
    const Type=types.get(value.runArray);
    if (!Type || value.offset!==next || !Number.isSafeInteger(value.length) || value.length<0) throw Error('Invalid result array');
    const end=next+value.length*Type.BYTES_PER_ELEMENT;
    if (end>file.size-start) throw Error('Incomplete result array');
    const index=arrays.length;
    arrays.push({Type,start:start+next,end:start+end});next=end;
    references.set(value,index);
    return value;
  });
  if (start+next!==file.size) throw Error('Invalid run length');
  const buffers=await Promise.all(arrays.map(async item=>new item.Type(await file.slice(item.start,item.end).arrayBuffer())));
  function restore(value) {
    if (!value || typeof value!=='object') return value;
    if (references.has(value)) return buffers[references.get(value)];
    for (const key of Object.keys(value)) value[key]=restore(value[key]);
    return value;
  }
  return restore(run);
}
