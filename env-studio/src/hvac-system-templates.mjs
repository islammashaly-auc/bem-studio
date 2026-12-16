// See third_party/licenses/EnergyPlus-LICENSE.txt for licensing and attribution.
// EnergyPlus 26.1 ExpandObjects output from the EnergyPlus HVACTemplate-5Zone
// VAVWaterCooled, FanCoil and UnitaryHeatPump examples. Zone fields are expanded
// for the project geometry. The hydronic presets use electric hot-water boilers.
export const systemTemplates = {
  "vav": {
    "AirLoopHVAC": {
      "VAV Sys 1": {
        "availability_manager_list_name": "VAV Sys 1 Availability Managers",
        "branch_list_name": "VAV Sys 1 Branches",
        "controller_list_name": "VAV Sys 1 Controllers",
        "demand_side_inlet_node_names": "VAV Sys 1 Supply Path Inlet",
        "demand_side_outlet_node_name": "VAV Sys 1 Return Air Outlet",
        "design_supply_air_flow_rate": "Autosize",
        "supply_side_inlet_node_name": "VAV Sys 1 Air Loop Inlet",
        "supply_side_outlet_node_names": "VAV Sys 1 Supply Fan Outlet"
      }
    },
    "AirLoopHVAC:ControllerList": {
      "VAV Sys 1 Controllers": {
        "controller_1_name": "VAV Sys 1 Cooling Coil Controller",
        "controller_1_object_type": "Controller:WaterCoil",
        "controller_2_name": "VAV Sys 1 Heating Coil Controller",
        "controller_2_object_type": "Controller:WaterCoil"
      },
      "VAV Sys 1 OA System Controllers": {
        "controller_1_name": "VAV Sys 1 OA Controller",
        "controller_1_object_type": "Controller:OutdoorAir"
      }
    },
    "AirLoopHVAC:OutdoorAirSystem": {
      "VAV Sys 1 OA System": {
        "controller_list_name": "VAV Sys 1 OA System Controllers",
        "outdoor_air_equipment_list_name": "VAV Sys 1 OA System Equipment"
      }
    },
    "AirLoopHVAC:OutdoorAirSystem:EquipmentList": {
      "VAV Sys 1 OA System Equipment": {
        "component_1_name": "VAV Sys 1 OA Mixing Box",
        "component_1_object_type": "OutdoorAir:Mixer"
      }
    },
    "AirLoopHVAC:ReturnPath": {
      "VAV Sys 1 Return Path": {
        "components": [
          {
            "component_name": "VAV Sys 1 Zone Mixer",
            "component_object_type": "AirLoopHVAC:ZoneMixer"
          }
        ],
        "return_air_path_outlet_node_name": "VAV Sys 1 Return Air Outlet"
      }
    },
    "AirLoopHVAC:SupplyPath": {
      "VAV Sys 1 Supply Path": {
        "components": [
          {
            "component_name": "VAV Sys 1 Zone Splitter",
            "component_object_type": "AirLoopHVAC:ZoneSplitter"
          }
        ],
        "supply_air_path_inlet_node_name": "VAV Sys 1 Supply Path Inlet"
      }
    },
    "AirLoopHVAC:ZoneMixer": {
      "VAV Sys 1 Zone Mixer": {
        "nodes": [
          {
            "inlet_node_name": "{zone} Return Outlet"
          }
        ],
        "outlet_node_name": "VAV Sys 1 Return Air Outlet"
      }
    },
    "AirLoopHVAC:ZoneSplitter": {
      "VAV Sys 1 Zone Splitter": {
        "inlet_node_name": "VAV Sys 1 Supply Path Inlet",
        "nodes": [
          {
            "outlet_node_name": "{zone} Zone Equip Inlet"
          }
        ]
      }
    },
    "AirTerminal:SingleDuct:VAV:Reheat": {
      "{zone} VAV Reheat": {
        "availability_schedule_name": "{zone}_Sched_Hvac",
        "air_inlet_node_name": "{zone} Zone Equip Inlet",
        "air_outlet_node_name": "{zone} Supply Inlet",
        "constant_minimum_air_flow_fraction": 0.3,
        "convergence_tolerance": 0.001,
        "damper_air_outlet_node_name": "{zone} Damper Outlet",
        "damper_heating_action": "Reverse",
        "maximum_air_flow_rate": "Autosize",
        "maximum_hot_water_or_steam_flow_rate": "Autosize",
        "minimum_hot_water_or_steam_flow_rate": 0,
        "reheat_coil_name": "{zone} Reheat Coil",
        "reheat_coil_object_type": "Coil:Heating:Water",
        "zone_minimum_air_flow_input_method": "Constant"
      }
    },
    "AvailabilityManager:LowTemperatureTurnOff": {
      "Chilled Water Loop Availability Low Temp Off": {
        "sensor_node_name": "Chilled Water Loop Outside Air Sensor",
        "temperature": 7.22
      }
    },
    "AvailabilityManager:NightCycle": {
      "VAV Sys 1 Availability": {
        "applicability_schedule_name": "HVACTemplate-Always 1",
        "control_type": "CycleOnAny",
        "cycling_run_time": 3600,
        "cycling_run_time_control_type": "FixedRunTime",
        "fan_schedule_name": "Building HVAC availability",
        "thermostat_tolerance": 0.2
      }
    },
    "AvailabilityManagerAssignmentList": {
      "Chilled Water Loop Availability List": {
        "managers": [
          {
            "availability_manager_name": "Chilled Water Loop Availability Low Temp Off",
            "availability_manager_object_type": "AvailabilityManager:LowTemperatureTurnOff"
          }
        ]
      },
      "VAV Sys 1 Availability Managers": {
        "managers": [
          {
            "availability_manager_name": "VAV Sys 1 Availability",
            "availability_manager_object_type": "AvailabilityManager:NightCycle"
          }
        ]
      }
    },
    "Boiler:HotWater": {
      "Main Boiler": {
        "boiler_flow_mode": "ConstantFlow",
        "boiler_water_inlet_node_name": "Main Boiler HW Inlet",
        "boiler_water_outlet_node_name": "Main Boiler HW Outlet",
        "design_water_flow_rate": "Autosize",
        "efficiency_curve_temperature_evaluation_variable": "LeavingBoiler",
        "fuel_type": "Electricity",
        "maximum_part_load_ratio": 1.1,
        "minimum_part_load_ratio": 0.0,
        "nominal_capacity": "Autosize",
        "nominal_thermal_efficiency": 1,
        "on_cycle_parasitic_electric_load": 0,
        "optimum_part_load_ratio": 1.0,
        "sizing_factor": 1.0,
        "water_outlet_upper_temperature_limit": 100.0
      }
    },
    "Branch": {
      "Chilled Water Loop ChW Demand Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Demand Bypass Inlet",
            "component_name": "Chilled Water Loop ChW Demand Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop ChW Demand Bypass Outlet"
          }
        ]
      },
      "Chilled Water Loop ChW Demand Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Demand Inlet",
            "component_name": "Chilled Water Loop ChW Demand Inlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop ChW Demand Inlet Pipe Outlet"
          }
        ]
      },
      "Chilled Water Loop ChW Demand Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Demand Outlet Pipe Inlet",
            "component_name": "Chilled Water Loop ChW Demand Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop ChW Demand Outlet"
          }
        ]
      },
      "Chilled Water Loop ChW Supply Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Supply Bypass Inlet",
            "component_name": "Chilled Water Loop ChW Supply Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop ChW Supply Bypass Outlet"
          }
        ]
      },
      "Chilled Water Loop ChW Supply Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Supply Inlet",
            "component_name": "Chilled Water Loop ChW Supply Pump",
            "component_object_type": "Pump:ConstantSpeed",
            "component_outlet_node_name": "Chilled Water Loop ChW Pump Outlet"
          }
        ]
      },
      "Chilled Water Loop ChW Supply Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Supply Outlet Pipe Inlet",
            "component_name": "Chilled Water Loop ChW Supply Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop ChW Supply Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Demand Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Demand Bypass Inlet",
            "component_name": "Chilled Water Loop CndW Demand Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop CndW Demand Bypass Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Demand Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Demand Inlet",
            "component_name": "Chilled Water Loop CndW Demand Inlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop CndW Demand Inlet Pipe Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Demand Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Demand Outlet Pipe Inlet",
            "component_name": "Chilled Water Loop CndW Demand Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop CndW Demand Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Supply Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Supply Bypass Inlet",
            "component_name": "Chilled Water Loop CndW Supply Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop CndW Supply Bypass Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Supply Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Supply Inlet",
            "component_name": "Chilled Water Loop CndW Supply Pump",
            "component_object_type": "Pump:VariableSpeed",
            "component_outlet_node_name": "Chilled Water Loop CndW Pump Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Supply Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Supply Outlet Pipe Inlet",
            "component_name": "Chilled Water Loop CndW Supply Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop CndW Supply Outlet"
          }
        ]
      },
      "Hot Water Loop HW Demand Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Demand Bypass Inlet",
            "component_name": "Hot Water Loop HW Demand Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Hot Water Loop HW Demand Bypass Outlet"
          }
        ]
      },
      "Hot Water Loop HW Demand Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Demand Inlet",
            "component_name": "Hot Water Loop HW Demand Inlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Hot Water Loop HW Demand Inlet Pipe Outlet"
          }
        ]
      },
      "Hot Water Loop HW Demand Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Demand Outlet Pipe Inlet",
            "component_name": "Hot Water Loop HW Demand Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Hot Water Loop HW Demand Outlet"
          }
        ]
      },
      "Hot Water Loop HW Supply Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Supply Bypass Inlet",
            "component_name": "Hot Water Loop HW Supply Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Hot Water Loop HW Supply Bypass Outlet"
          }
        ]
      },
      "Hot Water Loop HW Supply Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Supply Inlet",
            "component_name": "Hot Water Loop HW Supply Pump",
            "component_object_type": "Pump:ConstantSpeed",
            "component_outlet_node_name": "Hot Water Loop HW Pump Outlet"
          }
        ]
      },
      "Hot Water Loop HW Supply Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Supply Outlet Pipe Inlet",
            "component_name": "Hot Water Loop HW Supply Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Hot Water Loop HW Supply Outlet"
          }
        ]
      },
      "Main Boiler HW Branch": {
        "components": [
          {
            "component_inlet_node_name": "Main Boiler HW Inlet",
            "component_name": "Main Boiler",
            "component_object_type": "Boiler:HotWater",
            "component_outlet_node_name": "Main Boiler HW Outlet"
          }
        ]
      },
      "Main Chiller ChW Branch": {
        "components": [
          {
            "component_inlet_node_name": "Main Chiller ChW Inlet",
            "component_name": "Main Chiller",
            "component_object_type": "Chiller:Electric:EIR",
            "component_outlet_node_name": "Main Chiller ChW Outlet"
          }
        ]
      },
      "Main Chiller CndW Branch": {
        "components": [
          {
            "component_inlet_node_name": "Main Chiller Cnd Inlet",
            "component_name": "Main Chiller",
            "component_object_type": "Chiller:Electric:EIR",
            "component_outlet_node_name": "Main Chiller Cnd Outlet"
          }
        ]
      },
      "Main Tower CndW Branch": {
        "components": [
          {
            "component_inlet_node_name": "Main Tower CndW Inlet",
            "component_name": "Main Tower",
            "component_object_type": "CoolingTower:SingleSpeed",
            "component_outlet_node_name": "Main Tower CndW Outlet"
          }
        ]
      },
      "{zone} Reheat Coil HW Branch": {
        "components": [
          {
            "component_inlet_node_name": "{zone} Reheat Coil HW Inlet",
            "component_name": "{zone} Reheat Coil",
            "component_object_type": "Coil:Heating:Water",
            "component_outlet_node_name": "{zone} Reheat Coil HW Outlet"
          }
        ]
      },
      "VAV Sys 1 Cooling Coil ChW Branch": {
        "components": [
          {
            "component_inlet_node_name": "VAV Sys 1 Cooling Coil ChW Inlet",
            "component_name": "VAV Sys 1 Cooling Coil",
            "component_object_type": "Coil:Cooling:Water",
            "component_outlet_node_name": "VAV Sys 1 Cooling Coil ChW Outlet"
          }
        ]
      },
      "VAV Sys 1 Heating Coil HW Branch": {
        "components": [
          {
            "component_inlet_node_name": "VAV Sys 1 Heating Coil HW Inlet",
            "component_name": "VAV Sys 1 Heating Coil",
            "component_object_type": "Coil:Heating:Water",
            "component_outlet_node_name": "VAV Sys 1 Heating Coil HW Outlet"
          }
        ]
      },
      "VAV Sys 1 Main Branch": {
        "components": [
          {
            "component_inlet_node_name": "VAV Sys 1 Air Loop Inlet",
            "component_name": "VAV Sys 1 OA System",
            "component_object_type": "AirLoopHVAC:OutdoorAirSystem",
            "component_outlet_node_name": "VAV Sys 1 Mixed Air Outlet"
          },
          {
            "component_inlet_node_name": "VAV Sys 1 Mixed Air Outlet",
            "component_name": "VAV Sys 1 Cooling Coil",
            "component_object_type": "Coil:Cooling:Water",
            "component_outlet_node_name": "VAV Sys 1 Cooling Coil Outlet"
          },
          {
            "component_inlet_node_name": "VAV Sys 1 Cooling Coil Outlet",
            "component_name": "VAV Sys 1 Heating Coil",
            "component_object_type": "Coil:Heating:Water",
            "component_outlet_node_name": "VAV Sys 1 Heating Coil Outlet"
          },
          {
            "component_inlet_node_name": "VAV Sys 1 Heating Coil Outlet",
            "component_name": "VAV Sys 1 Supply Fan",
            "component_object_type": "Fan:VariableVolume",
            "component_outlet_node_name": "VAV Sys 1 Supply Fan Outlet"
          }
        ]
      }
    },
    "BranchList": {
      "Chilled Water Loop ChW Demand Side Branches": {
        "branches": [
          {
            "branch_name": "Chilled Water Loop ChW Demand Inlet Branch"
          },
          {
            "branch_name": "VAV Sys 1 Cooling Coil ChW Branch"
          },
          {
            "branch_name": "Chilled Water Loop ChW Demand Bypass Branch"
          },
          {
            "branch_name": "Chilled Water Loop ChW Demand Outlet Branch"
          }
        ]
      },
      "Chilled Water Loop ChW Supply Side Branches": {
        "branches": [
          {
            "branch_name": "Chilled Water Loop ChW Supply Inlet Branch"
          },
          {
            "branch_name": "Main Chiller ChW Branch"
          },
          {
            "branch_name": "Chilled Water Loop ChW Supply Bypass Branch"
          },
          {
            "branch_name": "Chilled Water Loop ChW Supply Outlet Branch"
          }
        ]
      },
      "Chilled Water Loop CndW Demand Side Branches": {
        "branches": [
          {
            "branch_name": "Chilled Water Loop CndW Demand Inlet Branch"
          },
          {
            "branch_name": "Main Chiller CndW Branch"
          },
          {
            "branch_name": "Chilled Water Loop CndW Demand Bypass Branch"
          },
          {
            "branch_name": "Chilled Water Loop CndW Demand Outlet Branch"
          }
        ]
      },
      "Chilled Water Loop CndW Supply Side Branches": {
        "branches": [
          {
            "branch_name": "Chilled Water Loop CndW Supply Inlet Branch"
          },
          {
            "branch_name": "Main Tower CndW Branch"
          },
          {
            "branch_name": "Chilled Water Loop CndW Supply Bypass Branch"
          },
          {
            "branch_name": "Chilled Water Loop CndW Supply Outlet Branch"
          }
        ]
      },
      "Hot Water Loop HW Demand Side Branches": {
        "branches": [
          {
            "branch_name": "Hot Water Loop HW Demand Inlet Branch"
          },
          {
            "branch_name": "{zone} Reheat Coil HW Branch"
          },
          {
            "branch_name": "VAV Sys 1 Heating Coil HW Branch"
          },
          {
            "branch_name": "Hot Water Loop HW Demand Bypass Branch"
          },
          {
            "branch_name": "Hot Water Loop HW Demand Outlet Branch"
          }
        ]
      },
      "Hot Water Loop HW Supply Side Branches": {
        "branches": [
          {
            "branch_name": "Hot Water Loop HW Supply Inlet Branch"
          },
          {
            "branch_name": "Main Boiler HW Branch"
          },
          {
            "branch_name": "Hot Water Loop HW Supply Bypass Branch"
          },
          {
            "branch_name": "Hot Water Loop HW Supply Outlet Branch"
          }
        ]
      },
      "VAV Sys 1 Branches": {
        "branches": [
          {
            "branch_name": "VAV Sys 1 Main Branch"
          }
        ]
      }
    },
    "Chiller:Electric:EIR": {
      "Main Chiller": {
        "chilled_water_inlet_node_name": "Main Chiller ChW Inlet",
        "chilled_water_outlet_node_name": "Main Chiller ChW Outlet",
        "chiller_flow_mode": "ConstantFlow",
        "condenser_inlet_node_name": "Main Chiller Cnd Inlet",
        "condenser_outlet_node_name": "Main Chiller Cnd Outlet",
        "condenser_type": "WaterCooled",
        "cooling_capacity_function_of_temperature_curve_name": "Main Chiller RecipCapFT",
        "design_heat_recovery_water_flow_rate": 0,
        "electric_input_to_cooling_output_ratio_function_of_part_load_ratio_curve_name": "Main Chiller RecipEIRFPLR",
        "electric_input_to_cooling_output_ratio_function_of_temperature_curve_name": "Main Chiller RecipEIRFT",
        "fraction_of_compressor_electric_consumption_rejected_by_condenser": 1,
        "leaving_chilled_water_lower_temperature_limit": 5.0,
        "maximum_part_load_ratio": 1.0,
        "minimum_part_load_ratio": 0.0,
        "minimum_unloading_ratio": 0.25,
        "optimum_part_load_ratio": 1.0,
        "reference_capacity": "Autosize",
        "reference_chilled_water_flow_rate": "Autosize",
        "reference_condenser_fluid_flow_rate": "Autosize",
        "reference_cop": 3.2,
        "reference_entering_condenser_fluid_temperature": 29.4,
        "reference_leaving_chilled_water_temperature": 6.67,
        "sizing_factor": 1.0
      }
    },
    "Coil:Cooling:Water": {
      "VAV Sys 1 Cooling Coil": {
        "air_inlet_node_name": "VAV Sys 1 Mixed Air Outlet",
        "air_outlet_node_name": "VAV Sys 1 Cooling Coil Outlet",
        "design_air_flow_rate": "Autosize",
        "design_inlet_air_humidity_ratio": "Autosize",
        "design_inlet_air_temperature": "Autosize",
        "design_inlet_water_temperature": "Autosize",
        "design_outlet_air_humidity_ratio": "Autosize",
        "design_outlet_air_temperature": "Autosize",
        "design_water_flow_rate": "Autosize",
        "heat_exchanger_configuration": "CrossFlow",
        "type_of_analysis": "DetailedAnalysis",
        "water_inlet_node_name": "VAV Sys 1 Cooling Coil ChW Inlet",
        "water_outlet_node_name": "VAV Sys 1 Cooling Coil ChW Outlet"
      }
    },
    "Coil:Heating:Water": {
      "{zone} Reheat Coil": {
        "air_inlet_node_name": "{zone} Damper Outlet",
        "air_outlet_node_name": "{zone} Supply Inlet",
        "maximum_water_flow_rate": "Autosize",
        "performance_input_method": "UFactorTimesAreaAndDesignWaterFlowRate",
        "rated_capacity": "Autosize",
        "rated_inlet_air_temperature": 16.6,
        "rated_inlet_water_temperature": 82.2,
        "rated_outlet_air_temperature": 32.2,
        "rated_outlet_water_temperature": 71.1,
        "rated_ratio_for_air_and_water_convection": 0.5,
        "u_factor_times_area_value": "Autosize",
        "water_inlet_node_name": "{zone} Reheat Coil HW Inlet",
        "water_outlet_node_name": "{zone} Reheat Coil HW Outlet"
      },
      "VAV Sys 1 Heating Coil": {
        "air_inlet_node_name": "VAV Sys 1 Cooling Coil Outlet",
        "air_outlet_node_name": "VAV Sys 1 Heating Coil Outlet",
        "maximum_water_flow_rate": "Autosize",
        "performance_input_method": "UFactorTimesAreaAndDesignWaterFlowRate",
        "rated_capacity": "Autosize",
        "rated_inlet_air_temperature": 16.6,
        "rated_inlet_water_temperature": 82.2,
        "rated_outlet_air_temperature": 32.2,
        "rated_outlet_water_temperature": 71.1,
        "rated_ratio_for_air_and_water_convection": 0.5,
        "u_factor_times_area_value": "Autosize",
        "water_inlet_node_name": "VAV Sys 1 Heating Coil HW Inlet",
        "water_outlet_node_name": "VAV Sys 1 Heating Coil HW Outlet"
      }
    },
    "CondenserEquipmentList": {
      "Chilled Water Loop All Condensers": {
        "equipment": [
          {
            "equipment_name": "Main Tower",
            "equipment_object_type": "CoolingTower:SingleSpeed"
          }
        ]
      }
    },
    "CondenserEquipmentOperationSchemes": {
      "Chilled Water Loop Condenser Operation": {
        "control_scheme_1_name": "Chilled Water Loop Condenser Operation All Hours",
        "control_scheme_1_object_type": "PlantEquipmentOperation:CoolingLoad",
        "control_scheme_1_schedule_name": "HVACTemplate-Always 1"
      }
    },
    "CondenserLoop": {
      "Chilled Water Loop Condenser Water Loop": {
        "condenser_demand_side_branch_list_name": "Chilled Water Loop CndW Demand Side Branches",
        "condenser_demand_side_connector_list_name": "Chilled Water Loop CndW Demand Side Connectors",
        "condenser_equipment_operation_scheme_name": "Chilled Water Loop Condenser Operation",
        "condenser_loop_temperature_setpoint_node_name": "Chilled Water Loop CndW Supply Outlet",
        "condenser_loop_volume": "Autocalculate",
        "condenser_side_branch_list_name": "Chilled Water Loop CndW Supply Side Branches",
        "condenser_side_connector_list_name": "Chilled Water Loop CndW Supply Side Connectors",
        "condenser_side_inlet_node_name": "Chilled Water Loop CndW Supply Inlet",
        "condenser_side_outlet_node_name": "Chilled Water Loop CndW Supply Outlet",
        "demand_side_inlet_node_name": "Chilled Water Loop CndW Demand Inlet",
        "demand_side_outlet_node_name": "Chilled Water Loop CndW Demand Outlet",
        "fluid_type": "Water",
        "load_distribution_scheme": "SequentialLoad",
        "maximum_loop_flow_rate": "Autosize",
        "maximum_loop_temperature": 80,
        "minimum_loop_flow_rate": 0,
        "minimum_loop_temperature": 5
      }
    },
    "Connector:Mixer": {
      "Chilled Water Loop ChW Demand Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Chilled Water Loop ChW Demand Bypass Branch"
          },
          {
            "inlet_branch_name": "VAV Sys 1 Cooling Coil ChW Branch"
          }
        ],
        "outlet_branch_name": "Chilled Water Loop ChW Demand Outlet Branch"
      },
      "Chilled Water Loop ChW Supply Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Chilled Water Loop ChW Supply Bypass Branch"
          },
          {
            "inlet_branch_name": "Main Chiller ChW Branch"
          }
        ],
        "outlet_branch_name": "Chilled Water Loop ChW Supply Outlet Branch"
      },
      "Chilled Water Loop CndW Demand Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Chilled Water Loop CndW Demand Bypass Branch"
          },
          {
            "inlet_branch_name": "Main Chiller CndW Branch"
          }
        ],
        "outlet_branch_name": "Chilled Water Loop CndW Demand Outlet Branch"
      },
      "Chilled Water Loop CndW Supply Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Chilled Water Loop CndW Supply Bypass Branch"
          },
          {
            "inlet_branch_name": "Main Tower CndW Branch"
          }
        ],
        "outlet_branch_name": "Chilled Water Loop CndW Supply Outlet Branch"
      },
      "Hot Water Loop HW Demand Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Hot Water Loop HW Demand Bypass Branch"
          },
          {
            "inlet_branch_name": "{zone} Reheat Coil HW Branch"
          },
          {
            "inlet_branch_name": "VAV Sys 1 Heating Coil HW Branch"
          }
        ],
        "outlet_branch_name": "Hot Water Loop HW Demand Outlet Branch"
      },
      "Hot Water Loop HW Supply Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Main Boiler HW Branch"
          },
          {
            "inlet_branch_name": "Hot Water Loop HW Supply Bypass Branch"
          }
        ],
        "outlet_branch_name": "Hot Water Loop HW Supply Outlet Branch"
      }
    },
    "Connector:Splitter": {
      "Chilled Water Loop ChW Demand Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Chilled Water Loop ChW Demand Bypass Branch"
          },
          {
            "outlet_branch_name": "VAV Sys 1 Cooling Coil ChW Branch"
          }
        ],
        "inlet_branch_name": "Chilled Water Loop ChW Demand Inlet Branch"
      },
      "Chilled Water Loop ChW Supply Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Chilled Water Loop ChW Supply Bypass Branch"
          },
          {
            "outlet_branch_name": "Main Chiller ChW Branch"
          }
        ],
        "inlet_branch_name": "Chilled Water Loop ChW Supply Inlet Branch"
      },
      "Chilled Water Loop CndW Demand Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Chilled Water Loop CndW Demand Bypass Branch"
          },
          {
            "outlet_branch_name": "Main Chiller CndW Branch"
          }
        ],
        "inlet_branch_name": "Chilled Water Loop CndW Demand Inlet Branch"
      },
      "Chilled Water Loop CndW Supply Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Chilled Water Loop CndW Supply Bypass Branch"
          },
          {
            "outlet_branch_name": "Main Tower CndW Branch"
          }
        ],
        "inlet_branch_name": "Chilled Water Loop CndW Supply Inlet Branch"
      },
      "Hot Water Loop HW Demand Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Hot Water Loop HW Demand Bypass Branch"
          },
          {
            "outlet_branch_name": "{zone} Reheat Coil HW Branch"
          },
          {
            "outlet_branch_name": "VAV Sys 1 Heating Coil HW Branch"
          }
        ],
        "inlet_branch_name": "Hot Water Loop HW Demand Inlet Branch"
      },
      "Hot Water Loop HW Supply Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Main Boiler HW Branch"
          },
          {
            "outlet_branch_name": "Hot Water Loop HW Supply Bypass Branch"
          }
        ],
        "inlet_branch_name": "Hot Water Loop HW Supply Inlet Branch"
      }
    },
    "ConnectorList": {
      "Chilled Water Loop ChW Demand Side Connectors": {
        "connector_1_name": "Chilled Water Loop ChW Demand Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Chilled Water Loop ChW Demand Mixer",
        "connector_2_object_type": "Connector:Mixer"
      },
      "Chilled Water Loop ChW Supply Side Connectors": {
        "connector_1_name": "Chilled Water Loop ChW Supply Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Chilled Water Loop ChW Supply Mixer",
        "connector_2_object_type": "Connector:Mixer"
      },
      "Chilled Water Loop CndW Demand Side Connectors": {
        "connector_1_name": "Chilled Water Loop CndW Demand Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Chilled Water Loop CndW Demand Mixer",
        "connector_2_object_type": "Connector:Mixer"
      },
      "Chilled Water Loop CndW Supply Side Connectors": {
        "connector_1_name": "Chilled Water Loop CndW Supply Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Chilled Water Loop CndW Supply Mixer",
        "connector_2_object_type": "Connector:Mixer"
      },
      "Hot Water Loop HW Demand Side Connectors": {
        "connector_1_name": "Hot Water Loop HW Demand Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Hot Water Loop HW Demand Mixer",
        "connector_2_object_type": "Connector:Mixer"
      },
      "Hot Water Loop HW Supply Side Connectors": {
        "connector_1_name": "Hot Water Loop HW Supply Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Hot Water Loop HW Supply Mixer",
        "connector_2_object_type": "Connector:Mixer"
      }
    },
    "Controller:OutdoorAir": {
      "VAV Sys 1 OA Controller": {
        "actuator_node_name": "VAV Sys 1 Outside Air Inlet",
        "economizer_control_action_type": "ModulateFlow",
        "economizer_control_type": "DifferentialDryBulb",
        "economizer_maximum_limit_dry_bulb_temperature": 19,
        "economizer_minimum_limit_dry_bulb_temperature": 4,
        "lockout_type": "NoLockout",
        "maximum_outdoor_air_flow_rate": "Autosize",
        "minimum_limit_type": "FixedMinimum",
        "minimum_outdoor_air_flow_rate": "Autosize",
        "minimum_outdoor_air_schedule_name": "Sched_AlwaysOn",
        "mixed_air_node_name": "VAV Sys 1 Mixed Air Outlet",
        "relief_air_outlet_node_name": "VAV Sys 1 Relief Air Outlet",
        "return_air_node_name": "VAV Sys 1 Air Loop Inlet"
      }
    },
    "Controller:WaterCoil": {
      "VAV Sys 1 Cooling Coil Controller": {
        "action": "Reverse",
        "actuator_node_name": "VAV Sys 1 Cooling Coil ChW Inlet",
        "actuator_variable": "Flow",
        "control_variable": "Temperature",
        "controller_convergence_tolerance": "Autosize",
        "maximum_actuated_flow": "Autosize",
        "minimum_actuated_flow": 0,
        "sensor_node_name": "VAV Sys 1 Cooling Coil Outlet"
      },
      "VAV Sys 1 Heating Coil Controller": {
        "action": "Normal",
        "actuator_node_name": "VAV Sys 1 Heating Coil HW Inlet",
        "actuator_variable": "Flow",
        "control_variable": "Temperature",
        "controller_convergence_tolerance": "Autosize",
        "maximum_actuated_flow": "Autosize",
        "minimum_actuated_flow": 0,
        "sensor_node_name": "VAV Sys 1 Heating Coil Outlet"
      }
    },
    "CoolingTower:SingleSpeed": {
      "Main Tower": {
        "blowdown_calculation_mode": "ConcentrationRatio",
        "blowdown_concentration_ratio": 3,
        "capacity_control": "FanCycling",
        "design_air_flow_rate": "Autosize",
        "design_fan_power": "Autosize",
        "design_u_factor_times_area_value": "Autosize",
        "design_water_flow_rate": "Autosize",
        "drift_loss_percent": 0.008,
        "evaporation_loss_mode": "SaturatedExit",
        "free_convection_capacity": "Autocalculate",
        "free_convection_regime_air_flow_rate": "Autocalculate",
        "free_convection_regime_u_factor_times_area_value": "Autocalculate",
        "outdoor_air_inlet_node_name": "Main Tower Cooling Tower Outdoor Air Inlet Node",
        "performance_input_method": "UFactorTimesAreaAndDesignWaterFlowRate",
        "sizing_factor": 1.0,
        "water_inlet_node_name": "Main Tower CndW Inlet",
        "water_outlet_node_name": "Main Tower CndW Outlet"
      }
    },
    "Curve:Biquadratic": {
      "Main Chiller RecipCapFT": {
        "coefficient1_constant": 0.507883,
        "coefficient2_x": 0.145228,
        "coefficient3_x_2": -0.00625644,
        "coefficient4_y": -0.0011178,
        "coefficient5_y_2": -0.0001296,
        "coefficient6_x_y": -0.00028188,
        "maximum_value_of_x": 10,
        "maximum_value_of_y": 35,
        "minimum_value_of_x": 5,
        "minimum_value_of_y": 24
      },
      "Main Chiller RecipEIRFT": {
        "coefficient1_constant": 1.03076,
        "coefficient2_x": -0.103536,
        "coefficient3_x_2": 0.00710208,
        "coefficient4_y": 0.0093186,
        "coefficient5_y_2": 0.00031752,
        "coefficient6_x_y": -0.00104328,
        "maximum_value_of_x": 10,
        "maximum_value_of_y": 35,
        "minimum_value_of_x": 5,
        "minimum_value_of_y": 24
      }
    },
    "Curve:Quadratic": {
      "Main Boiler Efficiency Curve": {
        "coefficient1_constant": 0.97,
        "coefficient2_x": 0.0633,
        "coefficient3_x_2": -0.0333,
        "maximum_value_of_x": 1.0,
        "minimum_value_of_x": 0.0
      },
      "Main Chiller RecipEIRFPLR": {
        "coefficient1_constant": 0.088065,
        "coefficient2_x": 1.137742,
        "coefficient3_x_2": -0.225806,
        "maximum_value_of_x": 1,
        "minimum_value_of_x": 0
      }
    },
    "DesignSpecification:ZoneAirDistribution": {
      "SZ DSZAD {zone}": {
        "zone_air_distribution_effectiveness_in_cooling_mode": 1,
        "zone_air_distribution_effectiveness_in_heating_mode": 1
      }
    },
    "Fan:VariableVolume": {
      "VAV Sys 1 Supply Fan": {
        "air_inlet_node_name": "VAV Sys 1 Heating Coil Outlet",
        "air_outlet_node_name": "VAV Sys 1 Supply Fan Outlet",
        "availability_schedule_name": "Building HVAC availability",
        "fan_power_coefficient_1": 0.35071223,
        "fan_power_coefficient_2": 0.30850535,
        "fan_power_coefficient_3": -0.54137364,
        "fan_power_coefficient_4": 0.87198823,
        "fan_power_coefficient_5": 0,
        "fan_power_minimum_flow_fraction": 0.25,
        "fan_power_minimum_flow_rate_input_method": "Fraction",
        "fan_total_efficiency": 0.7,
        "maximum_flow_rate": "Autosize",
        "motor_efficiency": 0.9,
        "motor_in_airstream_fraction": 1,
        "pressure_rise": 600
      }
    },
    "NodeList": {
      "Chilled Water Loop ChW Supply Setpoint Nodes": {
        "nodes": [
          {
            "node_name": "Main Chiller ChW Outlet"
          },
          {
            "node_name": "Chilled Water Loop ChW Supply Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Supply Setpoint Nodes": {
        "nodes": [
          {
            "node_name": "Main Tower CndW Outlet"
          },
          {
            "node_name": "Chilled Water Loop CndW Supply Outlet"
          }
        ]
      },
      "Hot Water Loop HW Supply Setpoint Nodes": {
        "nodes": [
          {
            "node_name": "Main Boiler HW Outlet"
          },
          {
            "node_name": "Hot Water Loop HW Supply Outlet"
          }
        ]
      },
      "VAV Sys 1 Mixed Air Nodes": {
        "nodes": [
          {
            "node_name": "VAV Sys 1 Cooling Coil Outlet"
          },
          {
            "node_name": "VAV Sys 1 Mixed Air Outlet"
          }
        ]
      }
    },
    "OutdoorAir:Mixer": {
      "VAV Sys 1 OA Mixing Box": {
        "mixed_air_node_name": "VAV Sys 1 Mixed Air Outlet",
        "outdoor_air_stream_node_name": "VAV Sys 1 Outside Air Inlet",
        "relief_air_stream_node_name": "VAV Sys 1 Relief Air Outlet",
        "return_air_stream_node_name": "VAV Sys 1 Air Loop Inlet"
      }
    },
    "OutdoorAir:Node": {
      "Chilled Water Loop Outside Air Sensor": {
        "height_above_ground": -1
      },
      "Main Tower Cooling Tower Outdoor Air Inlet Node": {
        "height_above_ground": -1
      }
    },
    "OutdoorAir:NodeList": {
      "OutdoorAir:NodeList 1": {
        "nodes": [
          {
            "node_or_nodelist_name": "VAV Sys 1 Outside Air Inlet"
          }
        ]
      }
    },
    "Pipe:Adiabatic": {
      "Chilled Water Loop ChW Demand Inlet Pipe": {
        "inlet_node_name": "Chilled Water Loop ChW Demand Inlet",
        "outlet_node_name": "Chilled Water Loop ChW Demand Inlet Pipe Outlet"
      },
      "Chilled Water Loop ChW Demand Outlet Pipe": {
        "inlet_node_name": "Chilled Water Loop ChW Demand Outlet Pipe Inlet",
        "outlet_node_name": "Chilled Water Loop ChW Demand Outlet"
      },
      "Chilled Water Loop ChW Demand Side Bypass Pipe": {
        "inlet_node_name": "Chilled Water Loop ChW Demand Bypass Inlet",
        "outlet_node_name": "Chilled Water Loop ChW Demand Bypass Outlet"
      },
      "Chilled Water Loop ChW Supply Outlet Pipe": {
        "inlet_node_name": "Chilled Water Loop ChW Supply Outlet Pipe Inlet",
        "outlet_node_name": "Chilled Water Loop ChW Supply Outlet"
      },
      "Chilled Water Loop ChW Supply Side Bypass Pipe": {
        "inlet_node_name": "Chilled Water Loop ChW Supply Bypass Inlet",
        "outlet_node_name": "Chilled Water Loop ChW Supply Bypass Outlet"
      },
      "Chilled Water Loop CndW Demand Inlet Pipe": {
        "inlet_node_name": "Chilled Water Loop CndW Demand Inlet",
        "outlet_node_name": "Chilled Water Loop CndW Demand Inlet Pipe Outlet"
      },
      "Chilled Water Loop CndW Demand Outlet Pipe": {
        "inlet_node_name": "Chilled Water Loop CndW Demand Outlet Pipe Inlet",
        "outlet_node_name": "Chilled Water Loop CndW Demand Outlet"
      },
      "Chilled Water Loop CndW Demand Side Bypass Pipe": {
        "inlet_node_name": "Chilled Water Loop CndW Demand Bypass Inlet",
        "outlet_node_name": "Chilled Water Loop CndW Demand Bypass Outlet"
      },
      "Chilled Water Loop CndW Supply Outlet Pipe": {
        "inlet_node_name": "Chilled Water Loop CndW Supply Outlet Pipe Inlet",
        "outlet_node_name": "Chilled Water Loop CndW Supply Outlet"
      },
      "Chilled Water Loop CndW Supply Side Bypass Pipe": {
        "inlet_node_name": "Chilled Water Loop CndW Supply Bypass Inlet",
        "outlet_node_name": "Chilled Water Loop CndW Supply Bypass Outlet"
      },
      "Hot Water Loop HW Demand Inlet Pipe": {
        "inlet_node_name": "Hot Water Loop HW Demand Inlet",
        "outlet_node_name": "Hot Water Loop HW Demand Inlet Pipe Outlet"
      },
      "Hot Water Loop HW Demand Outlet Pipe": {
        "inlet_node_name": "Hot Water Loop HW Demand Outlet Pipe Inlet",
        "outlet_node_name": "Hot Water Loop HW Demand Outlet"
      },
      "Hot Water Loop HW Demand Side Bypass Pipe": {
        "inlet_node_name": "Hot Water Loop HW Demand Bypass Inlet",
        "outlet_node_name": "Hot Water Loop HW Demand Bypass Outlet"
      },
      "Hot Water Loop HW Supply Outlet Pipe": {
        "inlet_node_name": "Hot Water Loop HW Supply Outlet Pipe Inlet",
        "outlet_node_name": "Hot Water Loop HW Supply Outlet"
      },
      "Hot Water Loop HW Supply Side Bypass Pipe": {
        "inlet_node_name": "Hot Water Loop HW Supply Bypass Inlet",
        "outlet_node_name": "Hot Water Loop HW Supply Bypass Outlet"
      }
    },
    "PlantEquipmentList": {
      "Chilled Water Loop All Chillers": {
        "equipment": [
          {
            "equipment_name": "Main Chiller",
            "equipment_object_type": "Chiller:Electric:EIR"
          }
        ]
      },
      "Hot Water Loop All Equipment": {
        "equipment": [
          {
            "equipment_name": "Main Boiler",
            "equipment_object_type": "Boiler:HotWater"
          }
        ]
      }
    },
    "PlantEquipmentOperation:CoolingLoad": {
      "Chilled Water Loop Chiller Operation All Hours": {
        "load_range_1_lower_limit": 0,
        "load_range_1_upper_limit": 1000000000000000.0,
        "range_1_equipment_list_name": "Chilled Water Loop All Chillers"
      },
      "Chilled Water Loop Condenser Operation All Hours": {
        "load_range_1_lower_limit": 0,
        "load_range_1_upper_limit": 1000000000000000.0,
        "range_1_equipment_list_name": "Chilled Water Loop All Condensers"
      }
    },
    "PlantEquipmentOperation:HeatingLoad": {
      "Hot Water Loop Operation All Hours": {
        "load_range_1_lower_limit": 0,
        "load_range_1_upper_limit": 1000000000000000.0,
        "range_1_equipment_list_name": "Hot Water Loop All Equipment"
      }
    },
    "PlantEquipmentOperationSchemes": {
      "Chilled Water Loop Chiller Operation": {
        "control_scheme_1_name": "Chilled Water Loop Chiller Operation All Hours",
        "control_scheme_1_object_type": "PlantEquipmentOperation:CoolingLoad",
        "control_scheme_1_schedule_name": "HVACTemplate-Always 1"
      },
      "Hot Water Loop Operation": {
        "control_scheme_1_name": "Hot Water Loop Operation All Hours",
        "control_scheme_1_object_type": "PlantEquipmentOperation:HeatingLoad",
        "control_scheme_1_schedule_name": "HVACTemplate-Always 1"
      }
    },
    "PlantLoop": {
      "Chilled Water Loop Chilled Water Loop": {
        "availability_manager_list_name": "Chilled Water Loop Availability List",
        "common_pipe_simulation": "None",
        "demand_side_branch_list_name": "Chilled Water Loop ChW Demand Side Branches",
        "demand_side_connector_list_name": "Chilled Water Loop ChW Demand Side Connectors",
        "demand_side_inlet_node_name": "Chilled Water Loop ChW Demand Inlet",
        "demand_side_outlet_node_name": "Chilled Water Loop ChW Demand Outlet",
        "fluid_type": "Water",
        "load_distribution_scheme": "SequentialLoad",
        "loop_temperature_setpoint_node_name": "Chilled Water Loop ChW Supply Outlet",
        "maximum_loop_flow_rate": "Autosize",
        "maximum_loop_temperature": 98,
        "minimum_loop_flow_rate": 0,
        "minimum_loop_temperature": 1,
        "plant_equipment_operation_scheme_name": "Chilled Water Loop Chiller Operation",
        "plant_loop_demand_calculation_scheme": "SingleSetpoint",
        "plant_loop_volume": "Autocalculate",
        "plant_side_branch_list_name": "Chilled Water Loop ChW Supply Side Branches",
        "plant_side_connector_list_name": "Chilled Water Loop ChW Supply Side Connectors",
        "plant_side_inlet_node_name": "Chilled Water Loop ChW Supply Inlet",
        "plant_side_outlet_node_name": "Chilled Water Loop ChW Supply Outlet"
      },
      "Hot Water Loop Hot Water Loop": {
        "demand_side_branch_list_name": "Hot Water Loop HW Demand Side Branches",
        "demand_side_connector_list_name": "Hot Water Loop HW Demand Side Connectors",
        "demand_side_inlet_node_name": "Hot Water Loop HW Demand Inlet",
        "demand_side_outlet_node_name": "Hot Water Loop HW Demand Outlet",
        "fluid_type": "Water",
        "load_distribution_scheme": "SequentialLoad",
        "loop_temperature_setpoint_node_name": "Hot Water Loop HW Supply Outlet",
        "maximum_loop_flow_rate": "Autosize",
        "maximum_loop_temperature": 100,
        "minimum_loop_flow_rate": 0,
        "minimum_loop_temperature": 10,
        "plant_equipment_operation_scheme_name": "Hot Water Loop Operation",
        "plant_loop_demand_calculation_scheme": "SingleSetpoint",
        "plant_loop_volume": "Autocalculate",
        "plant_side_branch_list_name": "Hot Water Loop HW Supply Side Branches",
        "plant_side_connector_list_name": "Hot Water Loop HW Supply Side Connectors",
        "plant_side_inlet_node_name": "Hot Water Loop HW Supply Inlet",
        "plant_side_outlet_node_name": "Hot Water Loop HW Supply Outlet"
      }
    },
    "Pump:ConstantSpeed": {
      "Chilled Water Loop ChW Supply Pump": {
        "design_flow_rate": "Autosize",
        "design_power_consumption": "Autosize",
        "design_pump_head": 179352,
        "fraction_of_motor_inefficiencies_to_fluid_stream": 0,
        "inlet_node_name": "Chilled Water Loop ChW Supply Inlet",
        "motor_efficiency": 0.9,
        "outlet_node_name": "Chilled Water Loop ChW Pump Outlet",
        "pump_control_type": "Intermittent"
      },
      "Hot Water Loop HW Supply Pump": {
        "design_flow_rate": "Autosize",
        "design_power_consumption": "Autosize",
        "design_pump_head": 179352,
        "fraction_of_motor_inefficiencies_to_fluid_stream": 0,
        "inlet_node_name": "Hot Water Loop HW Supply Inlet",
        "motor_efficiency": 0.9,
        "outlet_node_name": "Hot Water Loop HW Pump Outlet",
        "pump_control_type": "Intermittent"
      }
    },
    "Pump:VariableSpeed": {
      "Chilled Water Loop CndW Supply Pump": {
        "coefficient_1_of_the_part_load_performance_curve": 0,
        "coefficient_2_of_the_part_load_performance_curve": 0,
        "coefficient_3_of_the_part_load_performance_curve": 1,
        "coefficient_4_of_the_part_load_performance_curve": 0,
        "design_maximum_flow_rate": "Autosize",
        "design_minimum_flow_rate": 0,
        "design_power_consumption": "Autosize",
        "design_pump_head": 179352,
        "fraction_of_motor_inefficiencies_to_fluid_stream": 0,
        "inlet_node_name": "Chilled Water Loop CndW Supply Inlet",
        "motor_efficiency": 0.9,
        "outlet_node_name": "Chilled Water Loop CndW Pump Outlet",
        "pump_control_type": "Intermittent"
      }
    },
    "Schedule:Compact": {
      "HVACTemplate-Always 1": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 1
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      },
      "HVACTemplate-Always 4": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 4
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      },
      "HVACTemplate-Always 7.22": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 7.22
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      },
      "HVACTemplate-Always 10.0": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 10.0
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      },
      "HVACTemplate-Always 12.8": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 12.8
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      },
      "HVACTemplate-Always 29.4": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 29.4
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      }
    },
    "ScheduleTypeLimits": {
      "HVACTemplate Any Number": {}
    },
    "SetpointManager:MixedAir": {
      "VAV Sys 1 Cooling Coil Air Temp Manager": {
        "control_variable": "Temperature",
        "fan_inlet_node_name": "VAV Sys 1 Heating Coil Outlet",
        "fan_outlet_node_name": "VAV Sys 1 Supply Fan Outlet",
        "reference_setpoint_node_name": "VAV Sys 1 Supply Fan Outlet",
        "setpoint_node_or_nodelist_name": "VAV Sys 1 Mixed Air Nodes"
      },
      "VAV Sys 1 Heating Coil Air Temp Manager": {
        "control_variable": "Temperature",
        "fan_inlet_node_name": "VAV Sys 1 Heating Coil Outlet",
        "fan_outlet_node_name": "VAV Sys 1 Supply Fan Outlet",
        "reference_setpoint_node_name": "VAV Sys 1 Supply Path Inlet",
        "setpoint_node_or_nodelist_name": "VAV Sys 1 Heating Coil Outlet"
      }
    },
    "SetpointManager:OutdoorAirReset": {
      "Hot Water Loop HW Temp Manager": {
        "control_variable": "Temperature",
        "outdoor_high_temperature": 10,
        "outdoor_low_temperature": -6.7,
        "setpoint_at_outdoor_high_temperature": 65.6,
        "setpoint_at_outdoor_low_temperature": 82.2,
        "setpoint_node_or_nodelist_name": "Hot Water Loop HW Supply Setpoint Nodes"
      }
    },
    "SetpointManager:Scheduled": {
      "Chilled Water Loop ChW Temp Manager": {
        "control_variable": "Temperature",
        "schedule_name": "HVACTemplate-Always 7.22",
        "setpoint_node_or_nodelist_name": "Chilled Water Loop ChW Supply Setpoint Nodes"
      },
      "Chilled Water Loop CndW Temp Manager": {
        "control_variable": "Temperature",
        "schedule_name": "HVACTemplate-Always 29.4",
        "setpoint_node_or_nodelist_name": "Chilled Water Loop CndW Supply Setpoint Nodes"
      },
      "VAV Sys 1 Cooling Supply Air Temp Manager": {
        "control_variable": "Temperature",
        "schedule_name": "HVACTemplate-Always 12.8",
        "setpoint_node_or_nodelist_name": "VAV Sys 1 Supply Fan Outlet"
      },
      "VAV Sys 1 Heating Supply Air Temp Manager": {
        "control_variable": "Temperature",
        "schedule_name": "HVACTemplate-Always 10.0",
        "setpoint_node_or_nodelist_name": "VAV Sys 1 Supply Path Inlet"
      }
    },
    "Sizing:Plant": {
      "Sizing:Plant 1": {
        "design_loop_exit_temperature": 82,
        "loop_design_temperature_difference": 11.0,
        "loop_type": "Heating",
        "plant_or_condenser_loop_name": "Hot Water Loop Hot Water Loop"
      },
      "Sizing:Plant 2": {
        "design_loop_exit_temperature": 7.22,
        "loop_design_temperature_difference": 6.67,
        "loop_type": "Cooling",
        "plant_or_condenser_loop_name": "Chilled Water Loop Chilled Water Loop"
      },
      "Sizing:Plant 3": {
        "design_loop_exit_temperature": 29.4,
        "loop_design_temperature_difference": 5.6,
        "loop_type": "Condenser",
        "plant_or_condenser_loop_name": "Chilled Water Loop Condenser Water Loop"
      }
    },
    "Sizing:System": {
      "Sizing:System 1": {
        "100_outdoor_air_in_cooling": "No",
        "100_outdoor_air_in_heating": "No",
        "airloop_name": "VAV Sys 1",
        "central_cooling_capacity_control_method": "OnOff",
        "central_cooling_design_supply_air_humidity_ratio": 0.008,
        "central_cooling_design_supply_air_temperature": 12.8,
        "central_heating_design_supply_air_humidity_ratio": 0.008,
        "central_heating_design_supply_air_temperature": 10.0,
        "central_heating_maximum_system_air_flow_ratio": 0.3,
        "cooling_design_capacity": "Autosize",
        "cooling_design_capacity_method": "CoolingDesignCapacity",
        "cooling_supply_air_flow_rate": 0,
        "cooling_supply_air_flow_rate_method": "DesignDay",
        "design_outdoor_air_flow_rate": "Autosize",
        "heating_design_capacity": "Autosize",
        "heating_design_capacity_method": "HeatingDesignCapacity",
        "heating_supply_air_flow_rate": 0,
        "heating_supply_air_flow_rate_method": "DesignDay",
        "precool_design_humidity_ratio": 0.008,
        "precool_design_temperature": 11,
        "preheat_design_humidity_ratio": 0.008,
        "preheat_design_temperature": 7.2,
        "system_outdoor_air_method": "ZoneSum",
        "type_of_load_to_size_on": "Sensible",
        "type_of_zone_sum_to_use": "NonCoincident",
        "zone_maximum_outdoor_air_fraction": 1.0
      }
    },
    "Sizing:Zone": {
      "{zone} Sizing:Zone": {
        "cooling_design_air_flow_method": "DesignDay",
        "cooling_design_air_flow_rate": 0,
        "cooling_minimum_air_flow_fraction": 0,
        "design_specification_outdoor_air_object_name": "{zone}_OA",
        "design_specification_zone_air_distribution_object_name": "SZ DSZAD {zone}",
        "heating_design_air_flow_method": "DesignDay",
        "heating_design_air_flow_rate": 0,
        "heating_maximum_air_flow_fraction": 0,
        "zone_cooling_design_supply_air_humidity_ratio": 0.008,
        "zone_cooling_design_supply_air_temperature": 12.8,
        "zone_cooling_design_supply_air_temperature_difference": 11.11,
        "zone_cooling_design_supply_air_temperature_input_method": "SupplyAirTemperature",
        "zone_heating_design_supply_air_humidity_ratio": 0.008,
        "zone_heating_design_supply_air_temperature": 50.0,
        "zone_heating_design_supply_air_temperature_input_method": "SupplyAirTemperature",
        "zone_or_zonelist_name": "{zone}"
      }
    },
    "ZoneHVAC:AirDistributionUnit": {
      "{zone} ATU": {
        "air_distribution_unit_outlet_node_name": "{zone} Supply Inlet",
        "air_terminal_name": "{zone} VAV Reheat",
        "air_terminal_object_type": "AirTerminal:SingleDuct:VAV:Reheat"
      }
    },
    "ZoneHVAC:EquipmentConnections": {
      "{zone} ZoneHVAC:EquipmentConnections": {
        "zone_air_inlet_node_or_nodelist_name": "{zone} Supply Inlet",
        "zone_air_node_name": "{zone} Zone Air Node",
        "zone_conditioning_equipment_list_name": "{zone} Equipment",
        "zone_name": "{zone}",
        "zone_return_air_node_or_nodelist_name": "{zone} Return Outlet"
      }
    },
    "ZoneHVAC:EquipmentList": {
      "{zone} Equipment": {
        "equipment": [
          {
            "zone_equipment_cooling_sequence": 1,
            "zone_equipment_heating_or_no_load_sequence": 1,
            "zone_equipment_name": "{zone} ATU",
            "zone_equipment_object_type": "ZoneHVAC:AirDistributionUnit"
          }
        ],
        "load_distribution_scheme": "SequentialLoad"
      }
    }
  },
  "fcu": {
    "AvailabilityManager:LowTemperatureTurnOff": {
      "Chilled Water Loop Availability Low Temp Off": {
        "sensor_node_name": "Chilled Water Loop Outside Air Sensor",
        "temperature": 7.22
      }
    },
    "AvailabilityManagerAssignmentList": {
      "Chilled Water Loop Availability List": {
        "managers": [
          {
            "availability_manager_name": "Chilled Water Loop Availability Low Temp Off",
            "availability_manager_object_type": "AvailabilityManager:LowTemperatureTurnOff"
          }
        ]
      }
    },
    "Boiler:HotWater": {
      "Main Boiler": {
        "boiler_flow_mode": "ConstantFlow",
        "boiler_water_inlet_node_name": "Main Boiler HW Inlet",
        "boiler_water_outlet_node_name": "Main Boiler HW Outlet",
        "design_water_flow_rate": "Autosize",
        "efficiency_curve_temperature_evaluation_variable": "LeavingBoiler",
        "fuel_type": "Electricity",
        "maximum_part_load_ratio": 1.1,
        "minimum_part_load_ratio": 0.0,
        "nominal_capacity": "Autosize",
        "nominal_thermal_efficiency": 1,
        "on_cycle_parasitic_electric_load": 0,
        "optimum_part_load_ratio": 1.0,
        "sizing_factor": 1.0,
        "water_outlet_upper_temperature_limit": 100.0
      }
    },
    "Branch": {
      "Chilled Water Loop ChW Demand Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Demand Bypass Inlet",
            "component_name": "Chilled Water Loop ChW Demand Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop ChW Demand Bypass Outlet"
          }
        ]
      },
      "Chilled Water Loop ChW Demand Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Demand Inlet",
            "component_name": "Chilled Water Loop ChW Demand Inlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop ChW Demand Inlet Pipe Outlet"
          }
        ]
      },
      "Chilled Water Loop ChW Demand Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Demand Outlet Pipe Inlet",
            "component_name": "Chilled Water Loop ChW Demand Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop ChW Demand Outlet"
          }
        ]
      },
      "Chilled Water Loop ChW Supply Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Supply Bypass Inlet",
            "component_name": "Chilled Water Loop ChW Supply Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop ChW Supply Bypass Outlet"
          }
        ]
      },
      "Chilled Water Loop ChW Supply Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Supply Inlet",
            "component_name": "Chilled Water Loop ChW Supply Pump",
            "component_object_type": "Pump:ConstantSpeed",
            "component_outlet_node_name": "Chilled Water Loop ChW Pump Outlet"
          }
        ]
      },
      "Chilled Water Loop ChW Supply Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop ChW Supply Outlet Pipe Inlet",
            "component_name": "Chilled Water Loop ChW Supply Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop ChW Supply Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Demand Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Demand Bypass Inlet",
            "component_name": "Chilled Water Loop CndW Demand Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop CndW Demand Bypass Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Demand Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Demand Inlet",
            "component_name": "Chilled Water Loop CndW Demand Inlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop CndW Demand Inlet Pipe Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Demand Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Demand Outlet Pipe Inlet",
            "component_name": "Chilled Water Loop CndW Demand Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop CndW Demand Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Supply Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Supply Bypass Inlet",
            "component_name": "Chilled Water Loop CndW Supply Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop CndW Supply Bypass Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Supply Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Supply Inlet",
            "component_name": "Chilled Water Loop CndW Supply Pump",
            "component_object_type": "Pump:VariableSpeed",
            "component_outlet_node_name": "Chilled Water Loop CndW Pump Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Supply Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Chilled Water Loop CndW Supply Outlet Pipe Inlet",
            "component_name": "Chilled Water Loop CndW Supply Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Chilled Water Loop CndW Supply Outlet"
          }
        ]
      },
      "Hot Water Loop HW Demand Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Demand Bypass Inlet",
            "component_name": "Hot Water Loop HW Demand Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Hot Water Loop HW Demand Bypass Outlet"
          }
        ]
      },
      "Hot Water Loop HW Demand Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Demand Inlet",
            "component_name": "Hot Water Loop HW Demand Inlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Hot Water Loop HW Demand Inlet Pipe Outlet"
          }
        ]
      },
      "Hot Water Loop HW Demand Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Demand Outlet Pipe Inlet",
            "component_name": "Hot Water Loop HW Demand Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Hot Water Loop HW Demand Outlet"
          }
        ]
      },
      "Hot Water Loop HW Supply Bypass Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Supply Bypass Inlet",
            "component_name": "Hot Water Loop HW Supply Side Bypass Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Hot Water Loop HW Supply Bypass Outlet"
          }
        ]
      },
      "Hot Water Loop HW Supply Inlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Supply Inlet",
            "component_name": "Hot Water Loop HW Supply Pump",
            "component_object_type": "Pump:ConstantSpeed",
            "component_outlet_node_name": "Hot Water Loop HW Pump Outlet"
          }
        ]
      },
      "Hot Water Loop HW Supply Outlet Branch": {
        "components": [
          {
            "component_inlet_node_name": "Hot Water Loop HW Supply Outlet Pipe Inlet",
            "component_name": "Hot Water Loop HW Supply Outlet Pipe",
            "component_object_type": "Pipe:Adiabatic",
            "component_outlet_node_name": "Hot Water Loop HW Supply Outlet"
          }
        ]
      },
      "Main Boiler HW Branch": {
        "components": [
          {
            "component_inlet_node_name": "Main Boiler HW Inlet",
            "component_name": "Main Boiler",
            "component_object_type": "Boiler:HotWater",
            "component_outlet_node_name": "Main Boiler HW Outlet"
          }
        ]
      },
      "Main Chiller ChW Branch": {
        "components": [
          {
            "component_inlet_node_name": "Main Chiller ChW Inlet",
            "component_name": "Main Chiller",
            "component_object_type": "Chiller:Electric:EIR",
            "component_outlet_node_name": "Main Chiller ChW Outlet"
          }
        ]
      },
      "Main Chiller CndW Branch": {
        "components": [
          {
            "component_inlet_node_name": "Main Chiller Cnd Inlet",
            "component_name": "Main Chiller",
            "component_object_type": "Chiller:Electric:EIR",
            "component_outlet_node_name": "Main Chiller Cnd Outlet"
          }
        ]
      },
      "Main Tower CndW Branch": {
        "components": [
          {
            "component_inlet_node_name": "Main Tower CndW Inlet",
            "component_name": "Main Tower",
            "component_object_type": "CoolingTower:SingleSpeed",
            "component_outlet_node_name": "Main Tower CndW Outlet"
          }
        ]
      },
      "{zone} Cooling Coil ChW Branch": {
        "components": [
          {
            "component_inlet_node_name": "{zone} Cooling Coil ChW Inlet",
            "component_name": "{zone} Cooling Coil",
            "component_object_type": "Coil:Cooling:Water",
            "component_outlet_node_name": "{zone} Cooling Coil ChW Outlet"
          }
        ]
      },
      "{zone} Heating Coil HW Branch": {
        "components": [
          {
            "component_inlet_node_name": "{zone} Heating Coil HW Inlet",
            "component_name": "{zone} Heating Coil",
            "component_object_type": "Coil:Heating:Water",
            "component_outlet_node_name": "{zone} Heating Coil HW Outlet"
          }
        ]
      }
    },
    "BranchList": {
      "Chilled Water Loop ChW Demand Side Branches": {
        "branches": [
          {
            "branch_name": "Chilled Water Loop ChW Demand Inlet Branch"
          },
          {
            "branch_name": "{zone} Cooling Coil ChW Branch"
          },
          {
            "branch_name": "Chilled Water Loop ChW Demand Bypass Branch"
          },
          {
            "branch_name": "Chilled Water Loop ChW Demand Outlet Branch"
          }
        ]
      },
      "Chilled Water Loop ChW Supply Side Branches": {
        "branches": [
          {
            "branch_name": "Chilled Water Loop ChW Supply Inlet Branch"
          },
          {
            "branch_name": "Main Chiller ChW Branch"
          },
          {
            "branch_name": "Chilled Water Loop ChW Supply Bypass Branch"
          },
          {
            "branch_name": "Chilled Water Loop ChW Supply Outlet Branch"
          }
        ]
      },
      "Chilled Water Loop CndW Demand Side Branches": {
        "branches": [
          {
            "branch_name": "Chilled Water Loop CndW Demand Inlet Branch"
          },
          {
            "branch_name": "Main Chiller CndW Branch"
          },
          {
            "branch_name": "Chilled Water Loop CndW Demand Bypass Branch"
          },
          {
            "branch_name": "Chilled Water Loop CndW Demand Outlet Branch"
          }
        ]
      },
      "Chilled Water Loop CndW Supply Side Branches": {
        "branches": [
          {
            "branch_name": "Chilled Water Loop CndW Supply Inlet Branch"
          },
          {
            "branch_name": "Main Tower CndW Branch"
          },
          {
            "branch_name": "Chilled Water Loop CndW Supply Bypass Branch"
          },
          {
            "branch_name": "Chilled Water Loop CndW Supply Outlet Branch"
          }
        ]
      },
      "Hot Water Loop HW Demand Side Branches": {
        "branches": [
          {
            "branch_name": "Hot Water Loop HW Demand Inlet Branch"
          },
          {
            "branch_name": "{zone} Heating Coil HW Branch"
          },
          {
            "branch_name": "Hot Water Loop HW Demand Bypass Branch"
          },
          {
            "branch_name": "Hot Water Loop HW Demand Outlet Branch"
          }
        ]
      },
      "Hot Water Loop HW Supply Side Branches": {
        "branches": [
          {
            "branch_name": "Hot Water Loop HW Supply Inlet Branch"
          },
          {
            "branch_name": "Main Boiler HW Branch"
          },
          {
            "branch_name": "Hot Water Loop HW Supply Bypass Branch"
          },
          {
            "branch_name": "Hot Water Loop HW Supply Outlet Branch"
          }
        ]
      }
    },
    "Chiller:Electric:EIR": {
      "Main Chiller": {
        "chilled_water_inlet_node_name": "Main Chiller ChW Inlet",
        "chilled_water_outlet_node_name": "Main Chiller ChW Outlet",
        "chiller_flow_mode": "ConstantFlow",
        "condenser_inlet_node_name": "Main Chiller Cnd Inlet",
        "condenser_outlet_node_name": "Main Chiller Cnd Outlet",
        "condenser_type": "WaterCooled",
        "cooling_capacity_function_of_temperature_curve_name": "Main Chiller RecipCapFT",
        "design_heat_recovery_water_flow_rate": 0,
        "electric_input_to_cooling_output_ratio_function_of_part_load_ratio_curve_name": "Main Chiller RecipEIRFPLR",
        "electric_input_to_cooling_output_ratio_function_of_temperature_curve_name": "Main Chiller RecipEIRFT",
        "fraction_of_compressor_electric_consumption_rejected_by_condenser": 1,
        "leaving_chilled_water_lower_temperature_limit": 5.0,
        "maximum_part_load_ratio": 1.0,
        "minimum_part_load_ratio": 0.0,
        "minimum_unloading_ratio": 0.25,
        "optimum_part_load_ratio": 1.0,
        "reference_capacity": "Autosize",
        "reference_chilled_water_flow_rate": "Autosize",
        "reference_condenser_fluid_flow_rate": "Autosize",
        "reference_cop": 3.2,
        "reference_entering_condenser_fluid_temperature": 29.4,
        "reference_leaving_chilled_water_temperature": 6.67,
        "sizing_factor": 1.0
      }
    },
    "Coil:Cooling:Water": {
      "{zone} Cooling Coil": {
        "air_inlet_node_name": "{zone} Supply Fan Outlet",
        "air_outlet_node_name": "{zone} Cooling Coil Outlet",
        "design_air_flow_rate": "Autosize",
        "design_inlet_air_humidity_ratio": "Autosize",
        "design_inlet_air_temperature": "Autosize",
        "design_inlet_water_temperature": "Autosize",
        "design_outlet_air_humidity_ratio": "Autosize",
        "design_outlet_air_temperature": "Autosize",
        "design_water_flow_rate": "Autosize",
        "heat_exchanger_configuration": "CrossFlow",
        "type_of_analysis": "DetailedAnalysis",
        "water_inlet_node_name": "{zone} Cooling Coil ChW Inlet",
        "water_outlet_node_name": "{zone} Cooling Coil ChW Outlet"
      }
    },
    "Coil:Heating:Water": {
      "{zone} Heating Coil": {
        "air_inlet_node_name": "{zone} Cooling Coil Outlet",
        "air_outlet_node_name": "{zone} Supply Inlet",
        "maximum_water_flow_rate": "Autosize",
        "performance_input_method": "UFactorTimesAreaAndDesignWaterFlowRate",
        "rated_capacity": "Autosize",
        "rated_inlet_air_temperature": 16.6,
        "rated_inlet_water_temperature": 82.2,
        "rated_outlet_air_temperature": 32.2,
        "rated_outlet_water_temperature": 71.1,
        "rated_ratio_for_air_and_water_convection": 0.5,
        "u_factor_times_area_value": "Autosize",
        "water_inlet_node_name": "{zone} Heating Coil HW Inlet",
        "water_outlet_node_name": "{zone} Heating Coil HW Outlet"
      }
    },
    "CondenserEquipmentList": {
      "Chilled Water Loop All Condensers": {
        "equipment": [
          {
            "equipment_name": "Main Tower",
            "equipment_object_type": "CoolingTower:SingleSpeed"
          }
        ]
      }
    },
    "CondenserEquipmentOperationSchemes": {
      "Chilled Water Loop Condenser Operation": {
        "control_scheme_1_name": "Chilled Water Loop Condenser Operation All Hours",
        "control_scheme_1_object_type": "PlantEquipmentOperation:CoolingLoad",
        "control_scheme_1_schedule_name": "HVACTemplate-Always 1"
      }
    },
    "CondenserLoop": {
      "Chilled Water Loop Condenser Water Loop": {
        "condenser_demand_side_branch_list_name": "Chilled Water Loop CndW Demand Side Branches",
        "condenser_demand_side_connector_list_name": "Chilled Water Loop CndW Demand Side Connectors",
        "condenser_equipment_operation_scheme_name": "Chilled Water Loop Condenser Operation",
        "condenser_loop_temperature_setpoint_node_name": "Chilled Water Loop CndW Supply Outlet",
        "condenser_loop_volume": "Autocalculate",
        "condenser_side_branch_list_name": "Chilled Water Loop CndW Supply Side Branches",
        "condenser_side_connector_list_name": "Chilled Water Loop CndW Supply Side Connectors",
        "condenser_side_inlet_node_name": "Chilled Water Loop CndW Supply Inlet",
        "condenser_side_outlet_node_name": "Chilled Water Loop CndW Supply Outlet",
        "demand_side_inlet_node_name": "Chilled Water Loop CndW Demand Inlet",
        "demand_side_outlet_node_name": "Chilled Water Loop CndW Demand Outlet",
        "fluid_type": "Water",
        "load_distribution_scheme": "SequentialLoad",
        "maximum_loop_flow_rate": "Autosize",
        "maximum_loop_temperature": 80,
        "minimum_loop_flow_rate": 0,
        "minimum_loop_temperature": 5
      }
    },
    "Connector:Mixer": {
      "Chilled Water Loop ChW Demand Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Chilled Water Loop ChW Demand Bypass Branch"
          },
          {
            "inlet_branch_name": "{zone} Cooling Coil ChW Branch"
          }
        ],
        "outlet_branch_name": "Chilled Water Loop ChW Demand Outlet Branch"
      },
      "Chilled Water Loop ChW Supply Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Chilled Water Loop ChW Supply Bypass Branch"
          },
          {
            "inlet_branch_name": "Main Chiller ChW Branch"
          }
        ],
        "outlet_branch_name": "Chilled Water Loop ChW Supply Outlet Branch"
      },
      "Chilled Water Loop CndW Demand Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Chilled Water Loop CndW Demand Bypass Branch"
          },
          {
            "inlet_branch_name": "Main Chiller CndW Branch"
          }
        ],
        "outlet_branch_name": "Chilled Water Loop CndW Demand Outlet Branch"
      },
      "Chilled Water Loop CndW Supply Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Chilled Water Loop CndW Supply Bypass Branch"
          },
          {
            "inlet_branch_name": "Main Tower CndW Branch"
          }
        ],
        "outlet_branch_name": "Chilled Water Loop CndW Supply Outlet Branch"
      },
      "Hot Water Loop HW Demand Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Hot Water Loop HW Demand Bypass Branch"
          },
          {
            "inlet_branch_name": "{zone} Heating Coil HW Branch"
          }
        ],
        "outlet_branch_name": "Hot Water Loop HW Demand Outlet Branch"
      },
      "Hot Water Loop HW Supply Mixer": {
        "branches": [
          {
            "inlet_branch_name": "Main Boiler HW Branch"
          },
          {
            "inlet_branch_name": "Hot Water Loop HW Supply Bypass Branch"
          }
        ],
        "outlet_branch_name": "Hot Water Loop HW Supply Outlet Branch"
      }
    },
    "Connector:Splitter": {
      "Chilled Water Loop ChW Demand Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Chilled Water Loop ChW Demand Bypass Branch"
          },
          {
            "outlet_branch_name": "{zone} Cooling Coil ChW Branch"
          }
        ],
        "inlet_branch_name": "Chilled Water Loop ChW Demand Inlet Branch"
      },
      "Chilled Water Loop ChW Supply Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Chilled Water Loop ChW Supply Bypass Branch"
          },
          {
            "outlet_branch_name": "Main Chiller ChW Branch"
          }
        ],
        "inlet_branch_name": "Chilled Water Loop ChW Supply Inlet Branch"
      },
      "Chilled Water Loop CndW Demand Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Chilled Water Loop CndW Demand Bypass Branch"
          },
          {
            "outlet_branch_name": "Main Chiller CndW Branch"
          }
        ],
        "inlet_branch_name": "Chilled Water Loop CndW Demand Inlet Branch"
      },
      "Chilled Water Loop CndW Supply Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Chilled Water Loop CndW Supply Bypass Branch"
          },
          {
            "outlet_branch_name": "Main Tower CndW Branch"
          }
        ],
        "inlet_branch_name": "Chilled Water Loop CndW Supply Inlet Branch"
      },
      "Hot Water Loop HW Demand Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Hot Water Loop HW Demand Bypass Branch"
          },
          {
            "outlet_branch_name": "{zone} Heating Coil HW Branch"
          }
        ],
        "inlet_branch_name": "Hot Water Loop HW Demand Inlet Branch"
      },
      "Hot Water Loop HW Supply Splitter": {
        "branches": [
          {
            "outlet_branch_name": "Main Boiler HW Branch"
          },
          {
            "outlet_branch_name": "Hot Water Loop HW Supply Bypass Branch"
          }
        ],
        "inlet_branch_name": "Hot Water Loop HW Supply Inlet Branch"
      }
    },
    "ConnectorList": {
      "Chilled Water Loop ChW Demand Side Connectors": {
        "connector_1_name": "Chilled Water Loop ChW Demand Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Chilled Water Loop ChW Demand Mixer",
        "connector_2_object_type": "Connector:Mixer"
      },
      "Chilled Water Loop ChW Supply Side Connectors": {
        "connector_1_name": "Chilled Water Loop ChW Supply Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Chilled Water Loop ChW Supply Mixer",
        "connector_2_object_type": "Connector:Mixer"
      },
      "Chilled Water Loop CndW Demand Side Connectors": {
        "connector_1_name": "Chilled Water Loop CndW Demand Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Chilled Water Loop CndW Demand Mixer",
        "connector_2_object_type": "Connector:Mixer"
      },
      "Chilled Water Loop CndW Supply Side Connectors": {
        "connector_1_name": "Chilled Water Loop CndW Supply Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Chilled Water Loop CndW Supply Mixer",
        "connector_2_object_type": "Connector:Mixer"
      },
      "Hot Water Loop HW Demand Side Connectors": {
        "connector_1_name": "Hot Water Loop HW Demand Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Hot Water Loop HW Demand Mixer",
        "connector_2_object_type": "Connector:Mixer"
      },
      "Hot Water Loop HW Supply Side Connectors": {
        "connector_1_name": "Hot Water Loop HW Supply Splitter",
        "connector_1_object_type": "Connector:Splitter",
        "connector_2_name": "Hot Water Loop HW Supply Mixer",
        "connector_2_object_type": "Connector:Mixer"
      }
    },
    "CoolingTower:SingleSpeed": {
      "Main Tower": {
        "blowdown_calculation_mode": "ConcentrationRatio",
        "blowdown_concentration_ratio": 3,
        "capacity_control": "FanCycling",
        "design_air_flow_rate": "Autosize",
        "design_fan_power": "Autosize",
        "design_u_factor_times_area_value": "Autosize",
        "design_water_flow_rate": "Autosize",
        "drift_loss_percent": 0.008,
        "evaporation_loss_mode": "SaturatedExit",
        "free_convection_capacity": "Autocalculate",
        "free_convection_regime_air_flow_rate": "Autocalculate",
        "free_convection_regime_u_factor_times_area_value": "Autocalculate",
        "outdoor_air_inlet_node_name": "Main Tower Cooling Tower Outdoor Air Inlet Node",
        "performance_input_method": "UFactorTimesAreaAndDesignWaterFlowRate",
        "sizing_factor": 1.0,
        "water_inlet_node_name": "Main Tower CndW Inlet",
        "water_outlet_node_name": "Main Tower CndW Outlet"
      }
    },
    "Curve:Biquadratic": {
      "Main Chiller RecipCapFT": {
        "coefficient1_constant": 0.507883,
        "coefficient2_x": 0.145228,
        "coefficient3_x_2": -0.00625644,
        "coefficient4_y": -0.0011178,
        "coefficient5_y_2": -0.0001296,
        "coefficient6_x_y": -0.00028188,
        "maximum_value_of_x": 10,
        "maximum_value_of_y": 35,
        "minimum_value_of_x": 5,
        "minimum_value_of_y": 24
      },
      "Main Chiller RecipEIRFT": {
        "coefficient1_constant": 1.03076,
        "coefficient2_x": -0.103536,
        "coefficient3_x_2": 0.00710208,
        "coefficient4_y": 0.0093186,
        "coefficient5_y_2": 0.00031752,
        "coefficient6_x_y": -0.00104328,
        "maximum_value_of_x": 10,
        "maximum_value_of_y": 35,
        "minimum_value_of_x": 5,
        "minimum_value_of_y": 24
      }
    },
    "Curve:Quadratic": {
      "Main Boiler Efficiency Curve": {
        "coefficient1_constant": 0.97,
        "coefficient2_x": 0.0633,
        "coefficient3_x_2": -0.0333,
        "maximum_value_of_x": 1.0,
        "minimum_value_of_x": 0.0
      },
      "Main Chiller RecipEIRFPLR": {
        "coefficient1_constant": 0.088065,
        "coefficient2_x": 1.137742,
        "coefficient3_x_2": -0.225806,
        "maximum_value_of_x": 1,
        "minimum_value_of_x": 0
      }
    },
    "DesignSpecification:ZoneAirDistribution": {
      "SZ DSZAD {zone}": {
        "zone_air_distribution_effectiveness_in_cooling_mode": 1,
        "zone_air_distribution_effectiveness_in_heating_mode": 1
      }
    },
    "Fan:SystemModel": {
      "{zone} Supply Fan": {
        "air_inlet_node_name": "{zone} Mixed Air Outlet",
        "air_outlet_node_name": "{zone} Supply Fan Outlet",
        "availability_schedule_name": "{zone}_Sched_Hvac",
        "design_electric_power_consumption": "Autosize",
        "design_maximum_air_flow_rate": "Autosize",
        "design_power_sizing_method": "TotalEfficiencyAndPressure",
        "design_pressure_rise": 75,
        "electric_power_minimum_flow_rate_fraction": 0.0,
        "end_use_subcategory": "General",
        "fan_total_efficiency": 0.7,
        "motor_efficiency": 0.9,
        "motor_in_air_stream_fraction": 1,
        "number_of_speeds": 1,
        "speed_control_method": "Discrete",
        "speed_fractions": [
          {
            "speed_electric_power_fraction": 1.0,
            "speed_flow_fraction": 1.0
          }
        ]
      }
    },
    "NodeList": {
      "Chilled Water Loop ChW Supply Setpoint Nodes": {
        "nodes": [
          {
            "node_name": "Main Chiller ChW Outlet"
          },
          {
            "node_name": "Chilled Water Loop ChW Supply Outlet"
          }
        ]
      },
      "Chilled Water Loop CndW Supply Setpoint Nodes": {
        "nodes": [
          {
            "node_name": "Main Tower CndW Outlet"
          },
          {
            "node_name": "Chilled Water Loop CndW Supply Outlet"
          }
        ]
      },
      "Hot Water Loop HW Supply Setpoint Nodes": {
        "nodes": [
          {
            "node_name": "Main Boiler HW Outlet"
          },
          {
            "node_name": "Hot Water Loop HW Supply Outlet"
          }
        ]
      }
    },
    "OutdoorAir:Mixer": {
      "{zone} OA Mixing Box": {
        "mixed_air_node_name": "{zone} Mixed Air Outlet",
        "outdoor_air_stream_node_name": "{zone} Outside Air Inlet",
        "relief_air_stream_node_name": "{zone} Relief Air Outlet",
        "return_air_stream_node_name": "{zone} Fan Coil Return"
      }
    },
    "OutdoorAir:Node": {
      "Chilled Water Loop Outside Air Sensor": {
        "height_above_ground": -1
      },
      "Main Tower Cooling Tower Outdoor Air Inlet Node": {
        "height_above_ground": -1
      }
    },
    "OutdoorAir:NodeList": {
      "OutdoorAir:NodeList 1": {
        "nodes": [
          {
            "node_or_nodelist_name": "{zone} Outside Air Inlet"
          }
        ]
      }
    },
    "Pipe:Adiabatic": {
      "Chilled Water Loop ChW Demand Inlet Pipe": {
        "inlet_node_name": "Chilled Water Loop ChW Demand Inlet",
        "outlet_node_name": "Chilled Water Loop ChW Demand Inlet Pipe Outlet"
      },
      "Chilled Water Loop ChW Demand Outlet Pipe": {
        "inlet_node_name": "Chilled Water Loop ChW Demand Outlet Pipe Inlet",
        "outlet_node_name": "Chilled Water Loop ChW Demand Outlet"
      },
      "Chilled Water Loop ChW Demand Side Bypass Pipe": {
        "inlet_node_name": "Chilled Water Loop ChW Demand Bypass Inlet",
        "outlet_node_name": "Chilled Water Loop ChW Demand Bypass Outlet"
      },
      "Chilled Water Loop ChW Supply Outlet Pipe": {
        "inlet_node_name": "Chilled Water Loop ChW Supply Outlet Pipe Inlet",
        "outlet_node_name": "Chilled Water Loop ChW Supply Outlet"
      },
      "Chilled Water Loop ChW Supply Side Bypass Pipe": {
        "inlet_node_name": "Chilled Water Loop ChW Supply Bypass Inlet",
        "outlet_node_name": "Chilled Water Loop ChW Supply Bypass Outlet"
      },
      "Chilled Water Loop CndW Demand Inlet Pipe": {
        "inlet_node_name": "Chilled Water Loop CndW Demand Inlet",
        "outlet_node_name": "Chilled Water Loop CndW Demand Inlet Pipe Outlet"
      },
      "Chilled Water Loop CndW Demand Outlet Pipe": {
        "inlet_node_name": "Chilled Water Loop CndW Demand Outlet Pipe Inlet",
        "outlet_node_name": "Chilled Water Loop CndW Demand Outlet"
      },
      "Chilled Water Loop CndW Demand Side Bypass Pipe": {
        "inlet_node_name": "Chilled Water Loop CndW Demand Bypass Inlet",
        "outlet_node_name": "Chilled Water Loop CndW Demand Bypass Outlet"
      },
      "Chilled Water Loop CndW Supply Outlet Pipe": {
        "inlet_node_name": "Chilled Water Loop CndW Supply Outlet Pipe Inlet",
        "outlet_node_name": "Chilled Water Loop CndW Supply Outlet"
      },
      "Chilled Water Loop CndW Supply Side Bypass Pipe": {
        "inlet_node_name": "Chilled Water Loop CndW Supply Bypass Inlet",
        "outlet_node_name": "Chilled Water Loop CndW Supply Bypass Outlet"
      },
      "Hot Water Loop HW Demand Inlet Pipe": {
        "inlet_node_name": "Hot Water Loop HW Demand Inlet",
        "outlet_node_name": "Hot Water Loop HW Demand Inlet Pipe Outlet"
      },
      "Hot Water Loop HW Demand Outlet Pipe": {
        "inlet_node_name": "Hot Water Loop HW Demand Outlet Pipe Inlet",
        "outlet_node_name": "Hot Water Loop HW Demand Outlet"
      },
      "Hot Water Loop HW Demand Side Bypass Pipe": {
        "inlet_node_name": "Hot Water Loop HW Demand Bypass Inlet",
        "outlet_node_name": "Hot Water Loop HW Demand Bypass Outlet"
      },
      "Hot Water Loop HW Supply Outlet Pipe": {
        "inlet_node_name": "Hot Water Loop HW Supply Outlet Pipe Inlet",
        "outlet_node_name": "Hot Water Loop HW Supply Outlet"
      },
      "Hot Water Loop HW Supply Side Bypass Pipe": {
        "inlet_node_name": "Hot Water Loop HW Supply Bypass Inlet",
        "outlet_node_name": "Hot Water Loop HW Supply Bypass Outlet"
      }
    },
    "PlantEquipmentList": {
      "Chilled Water Loop All Chillers": {
        "equipment": [
          {
            "equipment_name": "Main Chiller",
            "equipment_object_type": "Chiller:Electric:EIR"
          }
        ]
      },
      "Hot Water Loop All Equipment": {
        "equipment": [
          {
            "equipment_name": "Main Boiler",
            "equipment_object_type": "Boiler:HotWater"
          }
        ]
      }
    },
    "PlantEquipmentOperation:CoolingLoad": {
      "Chilled Water Loop Chiller Operation All Hours": {
        "load_range_1_lower_limit": 0,
        "load_range_1_upper_limit": 1000000000000000.0,
        "range_1_equipment_list_name": "Chilled Water Loop All Chillers"
      },
      "Chilled Water Loop Condenser Operation All Hours": {
        "load_range_1_lower_limit": 0,
        "load_range_1_upper_limit": 1000000000000000.0,
        "range_1_equipment_list_name": "Chilled Water Loop All Condensers"
      }
    },
    "PlantEquipmentOperation:HeatingLoad": {
      "Hot Water Loop Operation All Hours": {
        "load_range_1_lower_limit": 0,
        "load_range_1_upper_limit": 1000000000000000.0,
        "range_1_equipment_list_name": "Hot Water Loop All Equipment"
      }
    },
    "PlantEquipmentOperationSchemes": {
      "Chilled Water Loop Chiller Operation": {
        "control_scheme_1_name": "Chilled Water Loop Chiller Operation All Hours",
        "control_scheme_1_object_type": "PlantEquipmentOperation:CoolingLoad",
        "control_scheme_1_schedule_name": "HVACTemplate-Always 1"
      },
      "Hot Water Loop Operation": {
        "control_scheme_1_name": "Hot Water Loop Operation All Hours",
        "control_scheme_1_object_type": "PlantEquipmentOperation:HeatingLoad",
        "control_scheme_1_schedule_name": "HVACTemplate-Always 1"
      }
    },
    "PlantLoop": {
      "Chilled Water Loop Chilled Water Loop": {
        "availability_manager_list_name": "Chilled Water Loop Availability List",
        "common_pipe_simulation": "None",
        "demand_side_branch_list_name": "Chilled Water Loop ChW Demand Side Branches",
        "demand_side_connector_list_name": "Chilled Water Loop ChW Demand Side Connectors",
        "demand_side_inlet_node_name": "Chilled Water Loop ChW Demand Inlet",
        "demand_side_outlet_node_name": "Chilled Water Loop ChW Demand Outlet",
        "fluid_type": "Water",
        "load_distribution_scheme": "SequentialLoad",
        "loop_temperature_setpoint_node_name": "Chilled Water Loop ChW Supply Outlet",
        "maximum_loop_flow_rate": "Autosize",
        "maximum_loop_temperature": 98,
        "minimum_loop_flow_rate": 0,
        "minimum_loop_temperature": 1,
        "plant_equipment_operation_scheme_name": "Chilled Water Loop Chiller Operation",
        "plant_loop_demand_calculation_scheme": "SingleSetpoint",
        "plant_loop_volume": "Autocalculate",
        "plant_side_branch_list_name": "Chilled Water Loop ChW Supply Side Branches",
        "plant_side_connector_list_name": "Chilled Water Loop ChW Supply Side Connectors",
        "plant_side_inlet_node_name": "Chilled Water Loop ChW Supply Inlet",
        "plant_side_outlet_node_name": "Chilled Water Loop ChW Supply Outlet"
      },
      "Hot Water Loop Hot Water Loop": {
        "demand_side_branch_list_name": "Hot Water Loop HW Demand Side Branches",
        "demand_side_connector_list_name": "Hot Water Loop HW Demand Side Connectors",
        "demand_side_inlet_node_name": "Hot Water Loop HW Demand Inlet",
        "demand_side_outlet_node_name": "Hot Water Loop HW Demand Outlet",
        "fluid_type": "Water",
        "load_distribution_scheme": "SequentialLoad",
        "loop_temperature_setpoint_node_name": "Hot Water Loop HW Supply Outlet",
        "maximum_loop_flow_rate": "Autosize",
        "maximum_loop_temperature": 100,
        "minimum_loop_flow_rate": 0,
        "minimum_loop_temperature": 10,
        "plant_equipment_operation_scheme_name": "Hot Water Loop Operation",
        "plant_loop_demand_calculation_scheme": "SingleSetpoint",
        "plant_loop_volume": "Autocalculate",
        "plant_side_branch_list_name": "Hot Water Loop HW Supply Side Branches",
        "plant_side_connector_list_name": "Hot Water Loop HW Supply Side Connectors",
        "plant_side_inlet_node_name": "Hot Water Loop HW Supply Inlet",
        "plant_side_outlet_node_name": "Hot Water Loop HW Supply Outlet"
      }
    },
    "Pump:ConstantSpeed": {
      "Chilled Water Loop ChW Supply Pump": {
        "design_flow_rate": "Autosize",
        "design_power_consumption": "Autosize",
        "design_pump_head": 179352,
        "fraction_of_motor_inefficiencies_to_fluid_stream": 0,
        "inlet_node_name": "Chilled Water Loop ChW Supply Inlet",
        "motor_efficiency": 0.9,
        "outlet_node_name": "Chilled Water Loop ChW Pump Outlet",
        "pump_control_type": "Intermittent"
      },
      "Hot Water Loop HW Supply Pump": {
        "design_flow_rate": "Autosize",
        "design_power_consumption": "Autosize",
        "design_pump_head": 179352,
        "fraction_of_motor_inefficiencies_to_fluid_stream": 0,
        "inlet_node_name": "Hot Water Loop HW Supply Inlet",
        "motor_efficiency": 0.9,
        "outlet_node_name": "Hot Water Loop HW Pump Outlet",
        "pump_control_type": "Intermittent"
      }
    },
    "Pump:VariableSpeed": {
      "Chilled Water Loop CndW Supply Pump": {
        "coefficient_1_of_the_part_load_performance_curve": 0,
        "coefficient_2_of_the_part_load_performance_curve": 0,
        "coefficient_3_of_the_part_load_performance_curve": 1,
        "coefficient_4_of_the_part_load_performance_curve": 0,
        "design_maximum_flow_rate": "Autosize",
        "design_minimum_flow_rate": 0,
        "design_power_consumption": "Autosize",
        "design_pump_head": 179352,
        "fraction_of_motor_inefficiencies_to_fluid_stream": 0,
        "inlet_node_name": "Chilled Water Loop CndW Supply Inlet",
        "motor_efficiency": 0.9,
        "outlet_node_name": "Chilled Water Loop CndW Pump Outlet",
        "pump_control_type": "Intermittent"
      }
    },
    "Schedule:Compact": {
      "HVACTemplate-Always 1": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 1
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      },
      "HVACTemplate-Always 4": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 4
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      },
      "HVACTemplate-Always 29.4": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 29.4
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      }
    },
    "ScheduleTypeLimits": {
      "HVACTemplate Any Number": {}
    },
    "SetpointManager:OutdoorAirReset": {
      "Chilled Water Loop ChW Temp Manager": {
        "control_variable": "Temperature",
        "outdoor_high_temperature": 26.7,
        "outdoor_low_temperature": 15.6,
        "setpoint_at_outdoor_high_temperature": 6.7,
        "setpoint_at_outdoor_low_temperature": 12.2,
        "setpoint_node_or_nodelist_name": "Chilled Water Loop ChW Supply Setpoint Nodes"
      },
      "Hot Water Loop HW Temp Manager": {
        "control_variable": "Temperature",
        "outdoor_high_temperature": 10,
        "outdoor_low_temperature": -6.7,
        "setpoint_at_outdoor_high_temperature": 65.6,
        "setpoint_at_outdoor_low_temperature": 82.2,
        "setpoint_node_or_nodelist_name": "Hot Water Loop HW Supply Setpoint Nodes"
      }
    },
    "SetpointManager:Scheduled": {
      "Chilled Water Loop CndW Temp Manager": {
        "control_variable": "Temperature",
        "schedule_name": "HVACTemplate-Always 29.4",
        "setpoint_node_or_nodelist_name": "Chilled Water Loop CndW Supply Setpoint Nodes"
      }
    },
    "Sizing:Plant": {
      "Sizing:Plant 1": {
        "design_loop_exit_temperature": 82,
        "loop_design_temperature_difference": 11.0,
        "loop_type": "Heating",
        "plant_or_condenser_loop_name": "Hot Water Loop Hot Water Loop"
      },
      "Sizing:Plant 2": {
        "design_loop_exit_temperature": 7.22,
        "loop_design_temperature_difference": 6.67,
        "loop_type": "Cooling",
        "plant_or_condenser_loop_name": "Chilled Water Loop Chilled Water Loop"
      },
      "Sizing:Plant 3": {
        "design_loop_exit_temperature": 29.4,
        "loop_design_temperature_difference": 5.6,
        "loop_type": "Condenser",
        "plant_or_condenser_loop_name": "Chilled Water Loop Condenser Water Loop"
      }
    },
    "Sizing:Zone": {
      "{zone} Sizing:Zone": {
        "cooling_design_air_flow_method": "DesignDay",
        "cooling_design_air_flow_rate": 0,
        "cooling_minimum_air_flow_fraction": 0,
        "design_specification_outdoor_air_object_name": "{zone}_OA",
        "design_specification_zone_air_distribution_object_name": "SZ DSZAD {zone}",
        "heating_design_air_flow_method": "DesignDay",
        "heating_design_air_flow_rate": 0,
        "heating_maximum_air_flow_fraction": 0,
        "zone_cooling_design_supply_air_humidity_ratio": 0.008,
        "zone_cooling_design_supply_air_temperature": 12.5,
        "zone_cooling_design_supply_air_temperature_difference": 11.11,
        "zone_cooling_design_supply_air_temperature_input_method": "SupplyAirTemperature",
        "zone_heating_design_supply_air_humidity_ratio": 0.008,
        "zone_heating_design_supply_air_temperature": 50,
        "zone_heating_design_supply_air_temperature_input_method": "SupplyAirTemperature",
        "zone_or_zonelist_name": "{zone}"
      }
    },
    "ZoneHVAC:EquipmentConnections": {
      "{zone} ZoneHVAC:EquipmentConnections": {
        "zone_air_exhaust_node_or_nodelist_name": "{zone} Fan Coil Return",
        "zone_air_inlet_node_or_nodelist_name": "{zone} Supply Inlet",
        "zone_air_node_name": "{zone} Zone Air Node",
        "zone_conditioning_equipment_list_name": "{zone} Equipment",
        "zone_name": "{zone}",
        "zone_return_air_node_or_nodelist_name": "{zone} Return Outlet"
      }
    },
    "ZoneHVAC:EquipmentList": {
      "{zone} Equipment": {
        "equipment": [
          {
            "zone_equipment_cooling_sequence": 1,
            "zone_equipment_heating_or_no_load_sequence": 1,
            "zone_equipment_name": "{zone} Fan Coil",
            "zone_equipment_object_type": "ZoneHVAC:FourPipeFanCoil"
          }
        ],
        "load_distribution_scheme": "SequentialLoad"
      }
    },
    "ZoneHVAC:FourPipeFanCoil": {
      "{zone} Fan Coil": {
        "air_inlet_node_name": "{zone} Fan Coil Return",
        "air_outlet_node_name": "{zone} Supply Inlet",
        "availability_schedule_name": "{zone}_Sched_Hvac",
        "capacity_control_method": "ConstantFanVariableFlow",
        "cooling_coil_name": "{zone} Cooling Coil",
        "cooling_coil_object_type": "Coil:Cooling:Water",
        "cooling_convergence_tolerance": 0.001,
        "heating_coil_name": "{zone} Heating Coil",
        "heating_coil_object_type": "Coil:Heating:Water",
        "heating_convergence_tolerance": 0.001,
        "low_speed_supply_air_flow_ratio": 0.33,
        "maximum_cold_water_flow_rate": "Autosize",
        "maximum_hot_water_flow_rate": "Autosize",
        "maximum_outdoor_air_flow_rate": "Autosize",
        "maximum_supply_air_flow_rate": "Autosize",
        "medium_speed_supply_air_flow_ratio": 0.66,
        "minimum_cold_water_flow_rate": 0,
        "minimum_hot_water_flow_rate": 0,
        "outdoor_air_mixer_name": "{zone} OA Mixing Box",
        "outdoor_air_mixer_object_type": "OutdoorAir:Mixer",
        "supply_air_fan_name": "{zone} Supply Fan",
        "supply_air_fan_object_type": "Fan:SystemModel"
      }
    }
  },
  "split": {
    "AirLoopHVAC": {
      "{zone} Split": {
        "availability_manager_list_name": "{zone} Split Availability Managers",
        "branch_list_name": "{zone} Split Branches",
        "demand_side_inlet_node_names": "{zone} Split Supply Path Inlet",
        "demand_side_outlet_node_name": "{zone} Split Return Air Outlet",
        "design_supply_air_flow_rate": "Autosize",
        "supply_side_inlet_node_name": "{zone} Split Air Loop Inlet",
        "supply_side_outlet_node_names": "{zone} Split Air Loop Outlet"
      }
    },
    "AirLoopHVAC:ControllerList": {
      "{zone} Split OA System Controllers": {
        "controller_1_name": "{zone} Split OA Controller",
        "controller_1_object_type": "Controller:OutdoorAir"
      }
    },
    "AirLoopHVAC:OutdoorAirSystem": {
      "{zone} Split OA System": {
        "controller_list_name": "{zone} Split OA System Controllers",
        "outdoor_air_equipment_list_name": "{zone} Split OA System Equipment"
      }
    },
    "AirLoopHVAC:OutdoorAirSystem:EquipmentList": {
      "{zone} Split OA System Equipment": {
        "component_1_name": "{zone} Split OA Mixing Box",
        "component_1_object_type": "OutdoorAir:Mixer"
      }
    },
    "AirLoopHVAC:ReturnPath": {
      "{zone} Split Return Path": {
        "components": [
          {
            "component_name": "{zone} Split Zone Mixer",
            "component_object_type": "AirLoopHVAC:ZoneMixer"
          }
        ],
        "return_air_path_outlet_node_name": "{zone} Split Return Air Outlet"
      }
    },
    "AirLoopHVAC:SupplyPath": {
      "{zone} Split Supply Path": {
        "components": [
          {
            "component_name": "{zone} Split Zone Splitter",
            "component_object_type": "AirLoopHVAC:ZoneSplitter"
          }
        ],
        "supply_air_path_inlet_node_name": "{zone} Split Supply Path Inlet"
      }
    },
    "AirLoopHVAC:UnitaryHeatPump:AirToAir": {
      "{zone} Split Heat Pump": {
        "air_inlet_node_name": "{zone} Split Mixed Air Outlet",
        "air_outlet_node_name": "{zone} Split Air Loop Outlet",
        "controlling_zone_or_thermostat_location": "{zone}",
        "cooling_coil_name": "{zone} Split Cooling Coil",
        "cooling_coil_object_type": "Coil:Cooling:DX:SingleSpeed",
        "cooling_supply_air_flow_rate": "Autosize",
        "fan_placement": "BlowThrough",
        "heating_coil_name": "{zone} Split HP Heating Coil",
        "heating_coil_object_type": "Coil:Heating:DX:SingleSpeed",
        "heating_supply_air_flow_rate": "Autosize",
        "maximum_outdoor_dry_bulb_temperature_for_supplemental_heater_operation": 21,
        "maximum_supply_air_temperature_from_supplemental_heater": "Autosize",
        "no_load_supply_air_flow_rate": "Autosize",
        "supplemental_heating_coil_name": "{zone} Split Sup Heat Coil",
        "supplemental_heating_coil_object_type": "Coil:Heating:Electric",
        "supply_air_fan_name": "{zone} Split Supply Fan",
        "supply_air_fan_object_type": "Fan:OnOff",
        "supply_air_fan_operating_mode_schedule_name": "HVACTemplate-Always 0"
      }
    },
    "AirLoopHVAC:ZoneMixer": {
      "{zone} Split Zone Mixer": {
        "nodes": [
          {
            "inlet_node_name": "{zone} Return Outlet"
          }
        ],
        "outlet_node_name": "{zone} Split Return Air Outlet"
      }
    },
    "AirLoopHVAC:ZoneSplitter": {
      "{zone} Split Zone Splitter": {
        "inlet_node_name": "{zone} Split Supply Path Inlet",
        "nodes": [
          {
            "outlet_node_name": "{zone} Zone Equip Inlet"
          }
        ]
      }
    },
    "AirTerminal:SingleDuct:ConstantVolume:NoReheat": {
      "{zone} CV": {
        "air_inlet_node_name": "{zone} Zone Equip Inlet",
        "air_outlet_node_name": "{zone} Supply Inlet",
        "maximum_air_flow_rate": "Autosize"
      }
    },
    "AvailabilityManager:NightCycle": {
      "{zone} Split Availability": {
        "applicability_schedule_name": "HVACTemplate-Always 1",
        "control_type": "CycleOnAny",
        "cycling_run_time": 3600,
        "cycling_run_time_control_type": "FixedRunTime",
        "fan_schedule_name": "{zone}_Sched_Hvac",
        "thermostat_tolerance": 0.2
      }
    },
    "AvailabilityManagerAssignmentList": {
      "{zone} Split Availability Managers": {
        "managers": [
          {
            "availability_manager_name": "{zone} Split Availability",
            "availability_manager_object_type": "AvailabilityManager:NightCycle"
          }
        ]
      }
    },
    "Branch": {
      "{zone} Split Main Branch": {
        "components": [
          {
            "component_inlet_node_name": "{zone} Split Air Loop Inlet",
            "component_name": "{zone} Split OA System",
            "component_object_type": "AirLoopHVAC:OutdoorAirSystem",
            "component_outlet_node_name": "{zone} Split Mixed Air Outlet"
          },
          {
            "component_inlet_node_name": "{zone} Split Mixed Air Outlet",
            "component_name": "{zone} Split Heat Pump",
            "component_object_type": "AirLoopHVAC:UnitaryHeatPump:AirToAir",
            "component_outlet_node_name": "{zone} Split Air Loop Outlet"
          }
        ]
      }
    },
    "BranchList": {
      "{zone} Split Branches": {
        "branches": [
          {
            "branch_name": "{zone} Split Main Branch"
          }
        ]
      }
    },
    "Coil:Cooling:DX:SingleSpeed": {
      "{zone} Split Cooling Coil": {
        "air_inlet_node_name": "{zone} Split Supply Fan Outlet",
        "air_outlet_node_name": "{zone} Split Cooling Coil Outlet",
        "condenser_air_inlet_node_name": "{zone} Split Cooling Coil Condenser Inlet",
        "condenser_type": "AirCooled",
        "crankcase_heater_capacity": 0,
        "energy_input_ratio_function_of_flow_fraction_curve_name": "{zone} Split Cool Coil EIR-FF",
        "energy_input_ratio_function_of_temperature_curve_name": "{zone} Split Cool Coil EIR-FT",
        "evaporative_condenser_effectiveness": 0,
        "evaporative_condenser_pump_rated_power_consumption": 0,
        "gross_rated_cooling_cop": 3,
        "gross_rated_sensible_heat_ratio": "Autosize",
        "gross_rated_total_cooling_capacity": "Autosize",
        "latent_capacity_time_constant": 0,
        "maximum_cycling_rate": 0,
        "maximum_outdoor_dry_bulb_temperature_for_crankcase_heater_operation": 10,
        "nominal_time_for_condensate_removal_to_begin": 0,
        "part_load_fraction_correlation_curve_name": "{zone} Split Cool Coil PLF",
        "rated_air_flow_rate": "Autosize",
        "ratio_of_initial_moisture_evaporation_rate_and_steady_state_latent_capacity": 0,
        "total_cooling_capacity_function_of_flow_fraction_curve_name": "{zone} Split Cool Coil Cap-FF",
        "total_cooling_capacity_function_of_temperature_curve_name": "{zone} Split Cool Coil Cap-FT"
      }
    },
    "Coil:Heating:DX:SingleSpeed": {
      "{zone} Split HP Heating Coil": {
        "air_inlet_node_name": "{zone} Split Cooling Coil Outlet",
        "air_outlet_node_name": "{zone} Split Heating Coil Outlet",
        "crankcase_heater_capacity": 0,
        "defrost_control": "Timed",
        "defrost_energy_input_ratio_function_of_temperature_curve_name": "{zone} Split HP Heating Coil DefrEIR-FT",
        "defrost_strategy": "ReverseCycle",
        "defrost_time_period_fraction": 0.058333,
        "energy_input_ratio_function_of_flow_fraction_curve_name": "{zone} Split HP Heating Coil EIR-FF",
        "energy_input_ratio_function_of_temperature_curve_name": "{zone} Split HP Heating Coil EIR-FT",
        "gross_rated_heating_capacity": "Autosize",
        "gross_rated_heating_cop": 2.75,
        "heating_capacity_function_of_flow_fraction_curve_name": "{zone} Split HP Heating Coil Cap-FF",
        "heating_capacity_function_of_temperature_curve_name": "{zone} Split HP Heating Coil Cap-FT",
        "maximum_outdoor_dry_bulb_temperature_for_crankcase_heater_operation": 0,
        "maximum_outdoor_dry_bulb_temperature_for_defrost_operation": 5,
        "minimum_outdoor_dry_bulb_temperature_for_compressor_operation": -8,
        "part_load_fraction_correlation_curve_name": "{zone} Split HP Heating Coil PLF",
        "rated_air_flow_rate": "Autosize",
        "resistive_defrost_heater_capacity": "Autosize"
      }
    },
    "Coil:Heating:Electric": {
      "{zone} Split Sup Heat Coil": {
        "air_inlet_node_name": "{zone} Split Heating Coil Outlet",
        "air_outlet_node_name": "{zone} Split Air Loop Outlet",
        "efficiency": 1,
        "nominal_capacity": "Autosize"
      }
    },
    "Controller:OutdoorAir": {
      "{zone} Split OA Controller": {
        "actuator_node_name": "{zone} Split Outside Air Inlet",
        "economizer_control_action_type": "ModulateFlow",
        "economizer_control_type": "DifferentialDryBulb",
        "economizer_maximum_limit_dry_bulb_temperature": 19,
        "lockout_type": "NoLockout",
        "maximum_outdoor_air_flow_rate": "Autosize",
        "minimum_limit_type": "FixedMinimum",
        "minimum_outdoor_air_flow_rate": "Autosize",
        "minimum_outdoor_air_schedule_name": "Sched_AlwaysOn",
        "mixed_air_node_name": "{zone} Split Mixed Air Outlet",
        "relief_air_outlet_node_name": "{zone} Split Relief Air Outlet",
        "return_air_node_name": "{zone} Split Air Loop Inlet"
      }
    },
    "Curve:Biquadratic": {
      "{zone} Split Cool Coil Cap-FT": {
        "coefficient1_constant": 0.942587793,
        "coefficient2_x": 0.009543347,
        "coefficient3_x_2": 0.00068377,
        "coefficient4_y": -0.011042676,
        "coefficient5_y_2": 5.249e-06,
        "coefficient6_x_y": -9.72e-06,
        "maximum_value_of_x": 23.88889,
        "maximum_value_of_y": 46.11111,
        "minimum_value_of_x": 12.77778,
        "minimum_value_of_y": 18.0
      },
      "{zone} Split Cool Coil EIR-FT": {
        "coefficient1_constant": 0.342414409,
        "coefficient2_x": 0.034885008,
        "coefficient3_x_2": -0.0006237,
        "coefficient4_y": 0.004977216,
        "coefficient5_y_2": 0.000437951,
        "coefficient6_x_y": -0.000728028,
        "maximum_value_of_x": 23.88889,
        "maximum_value_of_y": 46.11111,
        "minimum_value_of_x": 12.77778,
        "minimum_value_of_y": 18.0
      },
      "{zone} Split HP Heating Coil DefrEIR-FT": {
        "coefficient1_constant": 1,
        "coefficient2_x": 0,
        "coefficient3_x_2": 0,
        "coefficient4_y": 0,
        "coefficient5_y_2": 0,
        "coefficient6_x_y": 0,
        "maximum_value_of_x": 50,
        "maximum_value_of_y": 50,
        "minimum_value_of_x": 0,
        "minimum_value_of_y": 0
      }
    },
    "Curve:Cubic": {
      "{zone} Split HP Heating Coil Cap-FF": {
        "coefficient1_constant": 0.84,
        "coefficient2_x": 0.16,
        "coefficient3_x_2": 0.0,
        "coefficient4_x_3": 0.0,
        "maximum_value_of_x": 1.5,
        "minimum_value_of_x": 0.5
      },
      "{zone} Split HP Heating Coil Cap-FT": {
        "coefficient1_constant": 0.758746,
        "coefficient2_x": 0.027626,
        "coefficient3_x_2": 0.000148716,
        "coefficient4_x_3": 3.4992e-06,
        "maximum_value_of_x": 20.0,
        "minimum_value_of_x": -20.0
      },
      "{zone} Split HP Heating Coil EIR-FT": {
        "coefficient1_constant": 1.19248,
        "coefficient2_x": -0.0300438,
        "coefficient3_x_2": 0.00103745,
        "coefficient4_x_3": -2.3328e-05,
        "maximum_value_of_x": 20.0,
        "minimum_value_of_x": -20.0
      }
    },
    "Curve:Quadratic": {
      "{zone} Split Cool Coil Cap-FF": {
        "coefficient1_constant": 0.8,
        "coefficient2_x": 0.2,
        "coefficient3_x_2": 0,
        "maximum_value_of_x": 1.5,
        "minimum_value_of_x": 0.5
      },
      "{zone} Split Cool Coil EIR-FF": {
        "coefficient1_constant": 1.1552,
        "coefficient2_x": -0.1808,
        "coefficient3_x_2": 0.0256,
        "maximum_value_of_x": 1.5,
        "minimum_value_of_x": 0.5
      },
      "{zone} Split Cool Coil PLF": {
        "coefficient1_constant": 0.85,
        "coefficient2_x": 0.15,
        "coefficient3_x_2": 0,
        "maximum_value_of_x": 1,
        "minimum_value_of_x": 0
      },
      "{zone} Split HP Heating Coil EIR-FF": {
        "coefficient1_constant": 1.3824,
        "coefficient2_x": -0.4336,
        "coefficient3_x_2": 0.0512,
        "maximum_value_of_x": 1.0,
        "minimum_value_of_x": 0.0
      },
      "{zone} Split HP Heating Coil PLF": {
        "coefficient1_constant": 0.75,
        "coefficient2_x": 0.25,
        "coefficient3_x_2": 0.0,
        "maximum_value_of_x": 1.0,
        "minimum_value_of_x": 0.0
      }
    },
    "DesignSpecification:ZoneAirDistribution": {
      "SZ DSZAD {zone}": {
        "zone_air_distribution_effectiveness_in_cooling_mode": 1,
        "zone_air_distribution_effectiveness_in_heating_mode": 1
      }
    },
    "Fan:OnOff": {
      "{zone} Split Supply Fan": {
        "air_inlet_node_name": "{zone} Split Mixed Air Outlet",
        "air_outlet_node_name": "{zone} Split Supply Fan Outlet",
        "availability_schedule_name": "{zone}_Sched_Hvac",
        "fan_total_efficiency": 0.7,
        "maximum_flow_rate": "Autosize",
        "motor_efficiency": 0.9,
        "motor_in_airstream_fraction": 1,
        "pressure_rise": 600
      }
    },
    "OutdoorAir:Mixer": {
      "{zone} Split OA Mixing Box": {
        "mixed_air_node_name": "{zone} Split Mixed Air Outlet",
        "outdoor_air_stream_node_name": "{zone} Split Outside Air Inlet",
        "relief_air_stream_node_name": "{zone} Split Relief Air Outlet",
        "return_air_stream_node_name": "{zone} Split Air Loop Inlet"
      }
    },
    "OutdoorAir:Node": {
      "{zone} Split Cooling Coil Condenser Inlet": {
        "height_above_ground": -1
      }
    },
    "OutdoorAir:NodeList": {
      "OutdoorAir:NodeList 1": {
        "nodes": [
          {
            "node_or_nodelist_name": "{zone} Split Outside Air Inlet"
          }
        ]
      }
    },
    "Schedule:Compact": {
      "HVACTemplate-Always 0": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 0
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      },
      "HVACTemplate-Always 1": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 1
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      },
      "HVACTemplate-Always 4": {
        "data": [
          {
            "field": "Through: 12/31"
          },
          {
            "field": "For: AllDays"
          },
          {
            "field": "Until: 24:00"
          },
          {
            "field": 4
          }
        ],
        "schedule_type_limits_name": "HVACTemplate Any Number"
      }
    },
    "ScheduleTypeLimits": {
      "HVACTemplate Any Number": {}
    },
    "SetpointManager:MixedAir": {
      "{zone} Split Cooling Coil Air Temp Manager": {
        "control_variable": "Temperature",
        "fan_inlet_node_name": "{zone} Split Mixed Air Outlet",
        "fan_outlet_node_name": "{zone} Split Supply Fan Outlet",
        "reference_setpoint_node_name": "{zone} Split Air Loop Outlet",
        "setpoint_node_or_nodelist_name": "{zone} Split Mixed Air Outlet"
      }
    },
    "SetpointManager:SingleZone:Cooling": {
      "{zone} Split Economizer Supply Air Temp Manager": {
        "control_variable": "Temperature",
        "control_zone_name": "{zone}",
        "maximum_supply_air_temperature": 45,
        "minimum_supply_air_temperature": 13,
        "setpoint_node_or_nodelist_name": "{zone} Split Air Loop Outlet",
        "zone_inlet_node_name": "{zone} Supply Inlet",
        "zone_node_name": "{zone} Zone Air Node"
      }
    },
    "Sizing:System": {
      "{zone} Sizing:System": {
        "100_outdoor_air_in_cooling": "No",
        "100_outdoor_air_in_heating": "No",
        "airloop_name": "{zone} Split",
        "central_cooling_capacity_control_method": "OnOff",
        "central_cooling_design_supply_air_humidity_ratio": 0.008,
        "central_cooling_design_supply_air_temperature": 14,
        "central_heating_design_supply_air_humidity_ratio": 0.008,
        "central_heating_design_supply_air_temperature": 50.0,
        "central_heating_maximum_system_air_flow_ratio": 1,
        "cooling_design_capacity": "Autosize",
        "cooling_design_capacity_method": "CoolingDesignCapacity",
        "cooling_supply_air_flow_rate": 0,
        "cooling_supply_air_flow_rate_method": "DesignDay",
        "design_outdoor_air_flow_rate": "Autosize",
        "heating_design_capacity": "Autosize",
        "heating_design_capacity_method": "HeatingDesignCapacity",
        "heating_supply_air_flow_rate": 0,
        "heating_supply_air_flow_rate_method": "DesignDay",
        "precool_design_humidity_ratio": 0.008,
        "precool_design_temperature": 11,
        "preheat_design_humidity_ratio": 0.008,
        "preheat_design_temperature": 7,
        "system_outdoor_air_method": "ZoneSum",
        "type_of_load_to_size_on": "Sensible",
        "type_of_zone_sum_to_use": "NonCoincident",
        "zone_maximum_outdoor_air_fraction": 1.0
      }
    },
    "Sizing:Zone": {
      "{zone} Sizing:Zone": {
        "cooling_design_air_flow_method": "DesignDay",
        "cooling_design_air_flow_rate": 0,
        "cooling_minimum_air_flow_fraction": 0,
        "design_specification_outdoor_air_object_name": "{zone}_OA",
        "design_specification_zone_air_distribution_object_name": "SZ DSZAD {zone}",
        "heating_design_air_flow_method": "DesignDay",
        "heating_design_air_flow_rate": 0,
        "heating_maximum_air_flow_fraction": 0,
        "zone_cooling_design_supply_air_humidity_ratio": 0.008,
        "zone_cooling_design_supply_air_temperature": 14,
        "zone_cooling_design_supply_air_temperature_difference": 11.11,
        "zone_cooling_design_supply_air_temperature_input_method": "SupplyAirTemperature",
        "zone_heating_design_supply_air_humidity_ratio": 0.008,
        "zone_heating_design_supply_air_temperature": 50.0,
        "zone_heating_design_supply_air_temperature_input_method": "SupplyAirTemperature",
        "zone_or_zonelist_name": "{zone}"
      }
    },
    "ZoneHVAC:AirDistributionUnit": {
      "{zone} ATU": {
        "air_distribution_unit_outlet_node_name": "{zone} Supply Inlet",
        "air_terminal_name": "{zone} CV",
        "air_terminal_object_type": "AirTerminal:SingleDuct:ConstantVolume:NoReheat"
      }
    },
    "ZoneHVAC:EquipmentConnections": {
      "{zone} ZoneHVAC:EquipmentConnections": {
        "zone_air_inlet_node_or_nodelist_name": "{zone} Supply Inlet",
        "zone_air_node_name": "{zone} Zone Air Node",
        "zone_conditioning_equipment_list_name": "{zone} Equipment",
        "zone_name": "{zone}",
        "zone_return_air_node_or_nodelist_name": "{zone} Return Outlet"
      }
    },
    "ZoneHVAC:EquipmentList": {
      "{zone} Equipment": {
        "equipment": [
          {
            "zone_equipment_cooling_sequence": 1,
            "zone_equipment_heating_or_no_load_sequence": 1,
            "zone_equipment_name": "{zone} ATU",
            "zone_equipment_object_type": "ZoneHVAC:AirDistributionUnit"
          }
        ],
        "load_distribution_scheme": "SequentialLoad"
      }
    }
  }
};
