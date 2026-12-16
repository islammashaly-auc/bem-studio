import {combinedConstructionLibrary, DEFAULT_ASSEMBLY_IDS, EPIC_SOURCE} from './construction-library.mjs';
import {constructionKeyForSurface} from './btm-to-epjson.mjs';
import {buildPitchedRoofGeometry,clipPolygonToTriangle2D,planeZAtPoint} from './pitched-roof-geometry.mjs';

const plywood={id:'carbon-outdoor-plywood',name:'Outdoor plywood',carbonUnit:'m³',defaultThickness:0.018,
  carbonFactor:1777,carbonSource:'EPiC 2019 · outdoor plywood'};
const doorLeaf={id:'carbon-plywood-leaf',name:'Plywood leaf · 40 mm, excludes hardware',category:'door',
  layers:[{materialId:plywood.id,thickness:0.04}]};
function carbonLibrary(model){
  const library=combinedConstructionLibrary(model.library);
  library.materials.push(plywood);
  library.assemblies.push(doorLeaf);
  return library;
}

const labels={extWall:'Exterior wall',roof:'Roof',interiorWall:'Interior wall',slab:'Interior slab',
  exposedFloor:'Exterior slab',groundFloor:'Ground slab',window:'Windows',skylight:'Skylight',door:'Door'};
const glazings=new Set(['window','skylight']);
const round=new Intl.NumberFormat(undefined,{maximumFractionDigits:2});
function polygonArea(points=[]){
  if(points.length<3)return 0;
  let x=0,y=0,z=0;
  points.forEach((a,i)=>{
    const b=points[(i+1)%points.length];
    x+=(a.y-b.y)*((a.z||0)+(b.z||0));
    y+=((a.z||0)-(b.z||0))*(a.x+b.x);
    z+=(a.x-b.x)*(a.y+b.y);
  });
  return Math.hypot(x,y,z)/2;
}

function takeoff(model,scope){
  const zones=new Map((model.btm?.zones||[]).map(z=>[z.id,z]));
  const rows=[];
  for(const s of model.btm?.surfaces||[]){
    const zone=zones.get(s.zoneId);
    if(!zone)continue;
    const keys=['zone:'+(zone.persistentId||zone.id),'block:'+zone.sourceBlockId,'level:'+(zone.levelIdx??0),'building'];
    if(!keys.includes(scope))continue;
    const share=s.boundary==='Surface' && s.adjacentSurfaceId?0.5:1;
    function add(type,area,local){
      if(!(area>0))return;
      const assignment=t=>zone.constructions?.[t]?.assemblyId || model.defaults[t]?.assemblyId || DEFAULT_ASSEMBLY_IDS[t];
      const assembly=local || assignment(type) || (type==='skylight'?assignment('window'):null);
      const config=keys.map(key=>model.choices[key]?.[type]).find(Boolean);
      rows.push({type,area:area*share,assembly,config});
    }
    const pitched=s.type==='RoofCeiling' && s.boundary==='Outdoors' && s.roof?.ridgeHeight>0
      ?buildPitchedRoofGeometry(s).roofTriangles:[];
    let net=pitched.length?pitched.reduce((sum,triangle)=>sum+polygonArea(triangle),0):s.vertices3d?.length?polygonArea(s.vertices3d):s.area;
    for(const op of s.windows||[]){
      const area=Math.hypot(op.x2-op.x1,op.y2-op.y1)*op.height;
      net-=area;
      if(!op.isVoid && op.subtype!=='hole')add(op.subtype==='door'?'door':'window',area,op.energyAssemblyId);
    }
    for(const op of s.skylights||[]){
      const area=pitched.length?pitched.reduce((sum,triangle)=>{
        const projected=clipPolygonToTriangle2D(op.pts||[],triangle);
        return sum+polygonArea(projected.map(p=>({...p,z:planeZAtPoint(triangle,p)})));
      },0):polygonArea(op.vertices3d||op.pts);
      net-=area;
      if(!op.isVoid)add('skylight',area,op.energyAssemblyId);
    }
    add(constructionKeyForSurface(s),net,s.energyAssemblyId);
  }
  return rows;
}

export function assemblyAssessment(scope,typeOnly,model=window.carbonModel()){
  const library=carbonLibrary(model);
  const materials=new Map(library.materials.map(m=>[m.id,m]));
  const assemblies=new Map(library.assemblies.map(a=>[a.id,a]));
  const rows=[], missing=new Set(), details=new Set();
  let area=0;
  for(const item of takeoff(model,scope)){
    if(typeOnly && typeOnly!==item.type)continue;
    area+=item.area;
    const {type,config={mode:'energy'}}=item;
    function add(name,quantity,factor){
      if(!Number.isFinite(factor)||!Number.isFinite(quantity)||quantity<=0){
        missing.add(labels[type]+' · '+name);
        return;
      }
      rows.push({assembly:labels[type],material:name,basis:'quantity',quantity,factors:[factor,null,null,null]});
    }
    if(config.mode==='custom'){
      add('Custom · '+labels[type],item.area,config.factor);
      continue;
    }
    const assembly=assemblies.get(config.mode==='assembly'?config.id:item.assembly);
    const layers=config.mode==='material'?[{materialId:config.id,thickness:config.thickness}]:assembly?.layers;
    if(!layers){missing.add(labels[type]+' · missing layer assignment');continue;}
    if(config.mode!=='material')details.add(assembly.name);
    for(const layer of layers){
      const m=materials.get(layer.materialId);
      if(!m){missing.add(layer.materialId);continue;}
      const unit=m.carbonUnit || (m.type==='solid'?'m³':'m²');
      const scale=unit==='m³'?(layer.thickness??m.carbonThickness??m.defaultThickness):
        unit==='m'?m.carbonLengthPerArea:1;
      details.add(m.name+' · '+(m.carbonFactor==null?'Factor needed':round.format(m.carbonFactor)+' kg CO₂e/'+unit)+(m.carbonSource?' · '+m.carbonSource:''));
      add(m.name,item.area*scale,m.carbonFactor);
    }
  }
  return {rows,missing:[...missing],details:[...details],area};
}

export function carbonAssemblyForm(type,run,close){
  const scope=window.getCarbonScope();
  const model=window.carbonModel();
  const local=model.choices[scope]?.[type];
  const library=carbonLibrary(model);
  const form=document.createElement('form');
  form.className='carbon-edit';
  function field(label,control){
    const el=document.createElement('label');el.append(label,control);control.className='adv-inp';control.setAttribute('aria-label',label);form.append(el);return el;
  }
  const select=document.createElement('select');
  field('Carbon source',select);
  if(scope!=='building')select.add(new Option('Inherit assignment','inherit'));
  select.add(new Option('Use assigned Energy layers','energy'));
  const category=glazings.has(type)?'window':type==='roof'?'roof':type==='door'?'door':type.toLowerCase().includes('wall')?'wall':'floor';
  function options(label,items,prefix){
    const group=document.createElement('optgroup');group.label=label;
    for(const item of items)group.append(new Option(item.name,prefix+':'+item.id));
    select.append(group);
  }
  const doorIds=new Set([model.defaults.door?.assemblyId,...(model.btm?.zones||[]).map(z=>z.constructions?.door?.assemblyId),
    ...(model.btm?.surfaces||[]).flatMap(s=>(s.windows||[]).filter(op=>op.subtype==='door').map(op=>op.energyAssemblyId))]);
  const compatible=library.assemblies.filter(a=>a.category===category || (type==='door' && doorIds.has(a.id)));
  options('Assembly presets',compatible,'assembly');
  const ids=new Set(compatible.flatMap(a=>a.layers.map(l=>l.materialId)));
  options('Material presets',library.materials.filter(m=>ids.has(m.id)&&m.carbonFactor!=null),'material');
  select.add(new Option('Custom · enter factor','custom'));
  select.value=local?.id?local.mode+':'+local.id:local?.mode||(scope==='building'?'energy':'inherit');
  function number(label,value){
    const input=document.createElement('input');input.type='number';input.step='any';input.value=value??'';input.required=true;
    field(label,input);return input;
  }
  const factor=number('A1–A3 · kg CO₂e/m²',local?.factor);
  const thickness=number('Layer thickness · m',local?.thickness);thickness.min='0.000001';
  const summary=document.createElement('div');form.append(summary);
  const source=document.createElement('a');source.href=EPIC_SOURCE;source.target='_blank';source.rel='noopener';source.textContent='EPiC 2019 material factors';form.append(source);
  const config=()=>{
    const [mode,...id]=select.value.split(':');
    if(mode==='inherit')return null;
    if(mode==='custom')return {mode,factor:factor.valueAsNumber};
    if(mode==='material')return {mode,id:id.join(':'),thickness:thickness.valueAsNumber};
    return mode==='assembly'?{mode,id:id.join(':')}:{mode};
  };
  function update(reset){
    const material=library.materials.find(m=>select.value==='material:'+m.id);
    thickness.disabled=!(material?.carbonUnit==='m³');thickness.parentElement.hidden=thickness.disabled;
    if(material && (reset || !thickness.value))thickness.value=material.defaultThickness??'';
    factor.disabled=select.value!=='custom';factor.parentElement.hidden=factor.disabled;
    const choices={...model.choices,[scope]:{...model.choices[scope],[type]:config()}};
    const preview=assemblyAssessment(scope,type,{...model,choices});
    if(!preview.area){
      const id=select.value.startsWith('assembly:')?select.value.slice(9):
        select.value==='energy'?model.defaults[type]?.assemblyId || DEFAULT_ASSEMBLY_IDS[type]:null;
      const assembly=library.assemblies.find(a=>a.id===id);
      const layers=assembly?.layers.map(l=>library.materials.find(m=>m.id===l.materialId)).filter(Boolean) || [];
      for(const m of material?[material]:layers){
        preview.details.push(m.name+' · '+(m.carbonFactor==null?'Factor needed':round.format(m.carbonFactor)+' kg CO₂e/'+m.carbonUnit));
      }
    }
    summary.replaceChildren();
    for(const text of [round.format(preview.area)+' m² in selected scope',...preview.details,...preview.missing.map(m=>'Unassessed · '+m)]){
      const line=document.createElement('p');line.textContent=text;summary.append(line);
    }
  }
  select.onchange=()=>update(true);thickness.oninput=()=>update(false);factor.oninput=()=>update(false);
  update(false);
  for(const label of ['Apply','Run this assembly']){
    const b=document.createElement('button');b.className='construction-drawer-action';b.textContent=label;b.value=label;form.append(b);
  }
  form.onsubmit=e=>{
    e.preventDefault();
    const settings=model.choices[scope]||={};
    const choice=config();
    if(choice)settings[type]=choice;else delete settings[type];
    document.getElementById('carbon-results-popup').classList.remove('show');
    close();if(e.submitter?.value==='Run this assembly')run(type);
  };
  return form;
}
export const carbonAssemblyLabel=type=>labels[type];
