import {assemblyAssessment,carbonAssemblyLabel} from './carbon-assemblies.mjs';
const guide = 'https://www.istructe.org/IStructE/media/Public/TSE-Archive/2020/A-brief-guide-to-calculating-embodied-carbon.pdf#page=3';
const steel = 'https://www.aisc.org/globalassets/aisc/sustainability/aisc_industryavghotrolledstructuralsteelsections_lcareport_finalv2_03-27-2025.pdf#page=29';
const presets = [
  ['Concrete C30/37', 0.103, 'MPA · UK, 2018', guide],
  ['Concrete C32/40 · 50% GGBS', 0.089, 'ICE v3 · UK', guide],
  ['Cross-laminated timber', 0.437, 'ICE v3 · excludes sequestration', guide],
  ['Hot-rolled steel sections', 0.901, 'AISC · US, March 2025', steel],
];
const stages = ['A1–A3 · Product', 'A4 · Transport', 'A5 · Installation', 'C1–C4 · End of life'];
const format = new Intl.NumberFormat(undefined,{maximumFractionDigits:2});
const starter = () => ({assembly:'Floor', material:presets[0][0], source:presets[0][2], basis:'slab', mass:0, factors:[0.103,null,null,null]});
const inventory = () => window.getCarbonInventory() ?? [];
function element(tag,text) {
  const node=document.createElement(tag);
  if(text!=null) node.textContent=text;
  return node;
}
function action(label,fn) {
  const b=element('button',label);
  b.type='button'; b.className='adv-btn'; b.onclick=fn;
  return b;
}
export function editCarbonInventory(anchor) {
  const form=element('form');
  form.className='carbon-edit';
  const list=element('div');
  function add(row) {
    const box=element('fieldset');
    list.append(box);
    function field(label,node,value) {
      const wrapper=element('label',label);
      node.setAttribute('aria-label',label); node.className='adv-inp'; node.value=value ?? '';
      wrapper.append(node); box.append(wrapper);
      return node;
    }
    function select(label,options,value) {
      const node=element('select');
      for(const [key,text] of options) node.add(new Option(text,key));
      return field(label,node,value);
    }
    function input(label,value,numeric=false) {
      const node=element('input');
      if(numeric){node.type='number';node.step='any';}
      return field(label,node,value);
    }
    const presetIndex=presets.findIndex(([name,factor,source])=>name===row.material && factor===row.factors[0] && source===row.source);
    const library=select('Factor library',[['-1','Custom'],...presets.map(([name],i)=>[String(i),name])],String(presetIndex));
    const link=element('a','View published factor');
    link.target='_blank'; link.rel='noopener';box.append(link);
    const assembly=select('Assembly',['Floor','Wall','Roof','Frame','Foundation','Opening','Other'].map(a=>[a,a]),row.assembly);
    const material=input('Material',row.material);material.required=true;
    const source=input('Factor source',row.source);
    const basis=select('Quantity',[['mass','Entered mass'],['slab','Model floor area × 360 kg/m²']],row.basis);
    const mass=input('Mass (kg)',row.mass,true);mass.min='0.000001';mass.required=true;
    const syncMass=()=>{mass.disabled=basis.value==='slab';mass.parentElement.hidden=mass.disabled;};
    basis.onchange=syncMass;syncMass();
    box.append(element('small','Stage factors in kg CO₂e/kg. Leave unassessed stages blank.'));
    const factors=stages.map((label,i)=>input(label,row.factors[i],true));
    factors[0].required=true;
    function syncLink(){
      const preset=presets[library.value]; link.hidden=!preset;
      if(preset)link.href=preset[3];
    }
    library.onchange=()=>{
      const preset=presets[library.value];
      if(preset){material.value=preset[0];source.value=preset[2];factors[0].value=preset[1];}
      syncLink();
    };
    for(const node of [source,material,factors[0]])node.oninput=()=>{library.value='-1';syncLink();};
    syncLink();
    box.append(action('Remove material',()=>box.remove()));
    box.read=()=>({assembly:assembly.value,material:material.value.trim(),source:source.value.trim(),basis:basis.value,
      mass:Number(mass.value),factors:factors.map(node=>node.value===''?null:node.valueAsNumber)});
  }
  for(const row of inventory())add(row);
  const save=element('button','Apply');save.type='submit';save.className='adv-btn';
  form.append(element('p','These quantities are added to the modeled assemblies.'),list,action('Add material',()=>add({...starter(),basis:'mass',mass:null})),save);
  const close=window.showEnergyCommandEditor('Additional carbon materials',form,anchor);
  form.onsubmit=event=>{
    event.preventDefault();
    window.setCarbonInventory([...list.children].map(box=>box.read()));
    close();
  };
}

function carbonScopes() {
  const building={key:'building', label:'Whole building', area:0};
  const levels=[], blocks=new Map(), zones=[];
  for(const level of window.getProjectBrowserSnapshot().levels){
    const floor={key:level.id,label:'Level · '+level.label,area:0};
    levels.push(floor);
    for(const zone of level.zones){
      const area=Number(zone.area)||0;
      building.area+=area;
      floor.area+=area;
      zones.push({key:'zone:'+zone.id,label:'Zone · '+zone.label+' · '+level.label,area});
      if(zone.sourceBlockId){
        const id=zone.sourceBlockId;
        if(!blocks.has(id))blocks.set(id,{key:'block:'+id,label:'Block · '+window.carbonBlockLabel(id),area:0});
        blocks.get(id).area+=area;
      }
    }
  }
  return [building,...levels,...blocks.values(),...zones];
}

export function renderCarbonScope(group) {
  const field=element('label');
  field.className='ribbon-live-field';
  const select=element('select');
  select.setAttribute('aria-label','Carbon analysis scope');
  function refresh(){
    const key=window.getCarbonScope();
    const options=carbonScopes().map(scope=>new Option(scope.label,scope.key));
    if(!options.some(option=>option.value===key))options.push(new Option('Select an available scope',key));
    select.replaceChildren(...options);
    select.value=key;
  }
  refresh();
  select.onfocus=refresh;
  select.onpointerdown=refresh;
  select.onchange=()=>{window.setCarbonScope(select.value);window.envAnalysisRibbon?.subtabChanged();};
  field.append(select);
  group.append(field);
}

export function runCarbon(typeOnly) {
  const scopes=carbonScopes();
  const scope=scopes.find(item=>item.key===window.getCarbonScope());
  const buildingArea=scopes[0].area;
  const panel=document.getElementById('carbon-results-popup');
  panel.replaceChildren(element('h3','Embodied carbon'));
  if(!scope){
    panel.append(element('p','This scope is no longer available. Choose another level, block or zone.'));
    panel.classList.add('show');
    window.envResultsDrawer.reveal('carbon');
    return;
  }
  const area=scope.area;
  panel.append(element('p',scope.label+' · '+format.format(area)+' m²'));
  const massShare=scope.key==='building'?1:(buildingArea>0?area/buildingArea:0);
  const assessment=assemblyAssessment(scope.key,typeOnly);
  const rows=[...assessment.rows,...(typeOnly?[]:inventory())];
  if(typeOnly)panel.append(element('p',carbonAssemblyLabel(typeOnly)+' · '+format.format(assessment.area)+' m²'));
  if(assessment.missing.length)panel.append(element('p','Partial assessment. Missing factors or layers: '+assessment.missing.join(', ')+'.'));
  const totals=stages.map(()=>0), coverage=stages.map(()=>0), assemblies=new Map(),materials=new Map();
  let included=0;
  for(const row of rows){
    const quantity=row.basis==='quantity'?row.quantity:row.basis==='slab'?area*360:row.mass*massShare;
    if(!(quantity>0))continue;
    included++;
    let impact=0;
    row.factors.forEach((factor,i)=>{
      if(factor==null)return;
      const value=quantity*factor;
      impact+=value; totals[i]+=value; coverage[i]++;
    });
    for(const [map,name] of [[assemblies,row.assembly],[materials,row.material]])map.set(name,(map.get(name)||0)+impact);
  }
  function line(label,value){
    const node=element('div');node.className='carbon-breakdown';
    node.append(element('span',label),element('strong',value)); panel.append(node);
  }
  if(included){
    const total=totals.reduce((sum,v)=>sum+v,0);
    line('Assessed total',Math.abs(total)<1000 ? format.format(total)+' kg CO₂e' : format.format(total/1000)+' t CO₂e');
    if(area>0)line('Per model floor area',format.format(total/area)+' kg CO₂e/m²');
    panel.append(element('h3','By life-cycle stage · kg CO₂e'));
    stages.forEach((name,i)=>line(name,coverage[i]?format.format(totals[i])+(coverage[i]<included?' (partial)':''):'Unassessed'));
    for(const [label,map] of [['Assembly',assemblies],['Material',materials]]){
      panel.append(element('h3',label+' · kg CO₂e'));
      for(const [name,value] of [...map].sort((a,b)=>b[1]-a[1]))line(name,format.format(value));
    }
  }else panel.append(element('p',typeOnly?'No assessed materials for this assembly in the selected scope.':'Add model geometry or additional material quantities to calculate carbon.'));
  if(scope.key!=='building' && rows.some(row=>row.basis==='mass'))panel.append(element('p','Entered building masses are allocated by floor area. This scope represents '+format.format(100*massShare)+'% of the building.'));
  if(included && included<rows.length)panel.append(element('p',String(rows.length-included)+' material entries excluded because their quantity is zero.'));
  if(rows.some(row=>row.basis==='slab'))panel.append(element('p','Slab allowance uses model floor area × 150 mm × 2,400 kg/m³. Review quantities in Materials.'));
  panel.append(element('small','Estimate covers listed materials and assessed stages only. Use-stage impacts and module D are outside scope.'));
  panel.classList.add('show');
  window.envResultsDrawer.reveal('carbon');
}
