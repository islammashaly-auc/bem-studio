import {systemTemplates} from './hvac-system-templates.mjs';

// Shared air and water loops contain extensible lists with one branch or node per zone.
function expandFields(value, zones, zone) {
  if (Array.isArray(value)) return value.flatMap(item => {
    if (!zone && JSON.stringify(item).includes('{zone}')) return zones.map(id=>expandFields(item,zones,id));
    return [expandFields(item,zones,zone)];
  });
  if (value && typeof value==='object') return Object.fromEntries(
    Object.entries(value).map(([key,item])=>[key,expandFields(item,zones,zone)]));
  if (typeof value==='string' && zone) return value.replaceAll('{zone}',zone);
  return value;
}

export function installHvacSystem(model, system, days, availability) {
  const zones=Object.keys(model.Zone);
  delete model['ZoneHVAC:IdealLoadsAirSystem'];
  model['ZoneHVAC:EquipmentList']={};
  model['ZoneHVAC:EquipmentConnections']={};
  for (const zone of zones) {
    delete model.NodeList[zone+'_Inlet_Nodes'];
    delete model.NodeList[zone+'_Exhaust_Nodes'];
  }
  model['Schedule:Compact']['Building HVAC availability']=availability;
  for (const [type,objects] of Object.entries(systemTemplates[system])) {
    const target=model[type] ||= {};
    for (const [key,fields] of Object.entries(objects)) {
      if (key.includes('{zone}')) {
        for (const zone of zones) target[key.replaceAll('{zone}',zone)]=expandFields(fields,zones,zone);
      } else target[key]=expandFields(fields,zones,null);
    }
  }
  Object.assign(model.SimulationControl.SimulationControl,{
    do_zone_sizing_calculation:'Yes',do_system_sizing_calculation:system==='fcu'?'No':'Yes',
    do_plant_sizing_calculation:system==='split'?'No':'Yes',
  });
  model['SizingPeriod:WeatherFileDays']={};
  for (const [season,[month,day]] of Object.entries(days)) {
    model['SizingPeriod:WeatherFileDays'][season]={
      begin_month:month,begin_day_of_month:day,end_month:month,end_day_of_month:day,
      // Size equipment against an operating weekday at the weather extremes.
      day_of_week_for_start_day:'Monday',
    };
  }
  const meters=system==='split'?['Heating','Cooling','Fans']:['Heating','Cooling','Fans','Pumps','HeatRejection'];
  model['Output:Meter']=Object.fromEntries(meters.map(name=>[
    name,{key_name:name+':Electricity',reporting_frequency:'RunPeriod'},
  ]));
}
