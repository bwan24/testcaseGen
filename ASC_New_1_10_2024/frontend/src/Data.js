export const fteParameters = [
    {
        "name": "CNC Machine",
        "value": 1,
    },
    {
        "name": "Finished Goods Processing - Etching Machine",
        "value": 1,
    },
    {
        "name": "Finished Goods Processing - Quality Check",
        "value": 1,
    },
    {
        "name": "Finished Goods Processing - Packing",
        "value": 1,
    }
]

export const fteNonEditParams = [
    {
        "ObjectInstance": "CNCMachine_P2",
        "ProcessingTime": "Random.Uniform(1,3)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P2',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "FG_Processing_P2.EtchingMachine",
        "ProcessingTime": "Random.Uniform(0.02,0.07)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P2',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "FG_Processing_P2.QualityCheck",
        "ProcessingTime": "Random.Uniform(13,17)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P2',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "FG_Processing_P2.Packing",
        "ProcessingTime": "Random.Uniform(1,2)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P2',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "CNCMachine_P1",
        "ProcessingTime": "Random.Uniform(1,3)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P1',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "FG_Processing_P1.EtchingMachine",
        "ProcessingTime": "Random.Uniform(0.02,0.07)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P1',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "FG_Processing_P1.QualityCheck",
        "ProcessingTime": "Random.Uniform(13,17)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P1',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "FG_Processing_P1.Packing",
        "ProcessingTime": "Random.Uniform(1,2)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P1',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "CNCMachine_P3",
        "ProcessingTime": "Random.Uniform(1,3)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P3',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "FG_Processing_P3.EtchingMachine",
        "ProcessingTime": "Random.Uniform(0.02,0.07)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P3',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "FG_Processing_P3.QualityCheck",
        "ProcessingTime": "Random.Uniform(13,17)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P3',
        "UI_Editable": false
    },
    {
        "ObjectInstance": "FG_Processing_P3.Packing",
        "ProcessingTime": "Random.Uniform(1,2)",
        "MinNumberOfWorkers": 1,
        "NumberOfWorkers": 1,
        "MaxNumberOfWorkers": 1,
        "PlantId": 'P3',
        "UI_Editable": false
    },
]

export const assembly2EditParams = [
    {
        "ObjectInstance": "Assembly2_P2.TopHalfAssembly",
        "ProcessingTime": "Random.Uniform(18,22)",
        "MinNumberOfWorkers": 4,
        "NumberOfWorkers": 4,
        "MaxNumberOfWorkers": 12,
        "PlantId": 'P2',
        "UI_Editable": true
    },
    {
        "ObjectInstance": "Assembly2_P2.BottomHalfAssembly",
        "ProcessingTime": "Random.Uniform(28,30)",
        "MinNumberOfWorkers": 2,
        "NumberOfWorkers": 2,
        "MaxNumberOfWorkers": 8,
        "PlantId": 'P2',
        "UI_Editable": true
    },
    {
        "ObjectInstance": "Assembly1_P2.TopHalfAssembly",
        "ProcessingTime": "Random.Uniform(18,22)",
        "MinNumberOfWorkers": 4,
        "NumberOfWorkers": 4,
        "MaxNumberOfWorkers": 12,
        "PlantId": 'P2',
        "UI_Editable": true
    },
    {
        "ObjectInstance": "Assembly1_P2.BottomHalfAssembly",
        "ProcessingTime": "Random.Uniform(28,30)",
        "MinNumberOfWorkers": 2,
        "NumberOfWorkers": 2,
        "MaxNumberOfWorkers": 8,
        "PlantId": 'P2',
        "UI_Editable": true
    },
]

export const assembly1EditParams = [
    {
        "ObjectInstance": "Assembly1_P1.TopHalfAssembly",
        "ProcessingTime": "Random.Uniform(18,22)",
        "MinNumberOfWorkers": 4,
        "NumberOfWorkers": 4,
        "MaxNumberOfWorkers": 12,
        "PlantId": 'P1',
        "UI_Editable": true
    },
    {
        "ObjectInstance": "Assembly1_P1.BottomHalfAssembly",
        "ProcessingTime": "Random.Uniform(28,30)",
        "MinNumberOfWorkers": 2,
        "NumberOfWorkers": 2,
        "MaxNumberOfWorkers": 8,
        "PlantId": 'P1',
        "UI_Editable": true
    },
]

export const assembly3EditParams = [
    {
        "ObjectInstance": "Assembly1_P3.TopHalfAssembly",
        "ProcessingTime": "Random.Uniform(18,22)",
        "MinNumberOfWorkers": 4,
        "NumberOfWorkers": 4,
        "MaxNumberOfWorkers": 12,
        "PlantId": 'P3',
        "UI_Editable": true
    },
    {
        "ObjectInstance": "Assembly1_P3.BottomHalfAssembly",
        "ProcessingTime": "Random.Uniform(28,30)",
        "MinNumberOfWorkers": 2,
        "NumberOfWorkers": 2,
        "MaxNumberOfWorkers": 8,
        "PlantId": 'P3',
        "UI_Editable": true
    },
    {
        "ObjectInstance": "Assembly2_P3.TopHalfAssembly",
        "ProcessingTime": "Random.Uniform(18,22)",
        "MinNumberOfWorkers": 4,
        "NumberOfWorkers": 4,
        "MaxNumberOfWorkers": 12,
        "PlantId": 'P3',
        "UI_Editable": true
    },
    {
        "ObjectInstance": "Assembly2_P3.BottomHalfAssembly",
        "ProcessingTime": "Random.Uniform(28,30)",
        "MinNumberOfWorkers": 2,
        "NumberOfWorkers": 2,
        "MaxNumberOfWorkers": 8,
        "PlantId": 'P3',
        "UI_Editable": true
    },
    {
        "ObjectInstance": "Assembly3_P3.TopHalfAssembly",
        "ProcessingTime": "Random.Uniform(18,22)",
        "MinNumberOfWorkers": 4,
        "NumberOfWorkers": 4,
        "MaxNumberOfWorkers": 12,
        "PlantId": 'P3',
        "UI_Editable": true
    },
    {
        "ObjectInstance": "Assembly3_P3.BottomHalfAssembly",
        "ProcessingTime": "Random.Uniform(28,30)",
        "MinNumberOfWorkers": 2,
        "NumberOfWorkers": 2,
        "MaxNumberOfWorkers": 8,
        "PlantId": 'P3',
        "UI_Editable": true
    },
]

export const ftesBaselineOutput = [
    {
        "metric": "P1 Avg Time To Produce 1 FG (h)",
        "value": "2.3606"
    },
    {
        "metric": "P2 Avg Time To Produce 1 FG (h)",
        "value": "2.2885"
    },
    {
        "metric": "P3 Avg Time To Produce 1 FG (h)",
        "value": "2.2260"
    },
    {
        "metric": "P1 Total FG Produced",
        "value": "218"
    },
    {
        "metric": "P2 Total FG Produced",
        "value": "219"
    },
    {
        "metric": "P3  Total FG Produced",
        "value": "266"
    },
    {
        "metric": "P1 Total Working Hours (h)",
        "value": "9"
    },
    {
        "metric": "P2 Total Working Hours (h)",
        "value": "9"
    },
    {
        "metric": "P3 Total Working Hours (h)",
        "value": "9"
    },
    {
        "metric": "Utilisation P1 (%)",
        "value": "100"
    },
    {
        "metric": "Utilisation P2 (%)",
        "value": "100"
    },
    {
        "metric": "Utilisation P3 (%)",
        "value": "100"
    },
    {
        "metric": "Total Labor Cost  P1 ($)",
        "value": "1,008"
    },
    {
        "metric": "Total Labor Cost  P2 ($)",
        "value": "1,440"
    },
    {
        "metric": "Total Labor Cost  P3 ($)",
        "value": "2,016"
    },
    {
        "metric": "P1 Total Raw Material Cost ($)",
        "value": "38,150"
    },
    {
        "metric": "P2 Total Raw Material Cost ($)",
        "value": "38,325"
    },
    {
        "metric": "P3 Total Raw Material Cost ($)",
        "value": "46,550"
    },
    {
        "metric": "P1 Capex ($/year)",
        "value": "100,000"
    },
    {
        "metric": "P2 Capex ($/year)",
        "value": "200,000"
    },
    {
        "metric": "P3 Capex ($/year)",
        "value": "300,000"
    }
]

export const workSchedule2 = {
    "ShiftId": 1,
    "StartingTime": "4/22/2024 8:00:00 AM",
    "EndingTime": "4/22/2024 5:00:00 PM",
    "ScheduleProperty1": "WorkScheduleP2",
    "Editable": true
}

export const workSchedule1 = {
    "ShiftId": 1,
    "StartingTime": "4/22/2024 8:00:00 AM",
    "EndingTime": "4/22/2024 5:00:00 PM",
    "ScheduleProperty1": "WorkScheduleP1",
    "Editable": true
}

export const workSchedule3 = {
    "ShiftId": 1,
    "StartingTime": "4/22/2024 8:00:00 AM",
    "EndingTime": "4/22/2024 5:00:00 PM",
    "ScheduleProperty1": "WorkScheduleP3",
    "Editable": true
}

export const lineGraphYAxis = [
    80,
    72,
    71,
    80,
    74,
    66,
    69,
    65,
    68,
    80,
    71,
    78,
    77,
    78,
    77,
    65,
    78,
    71,
    80,
    85,
    76,
    71,
    89,
    82,
    81,
    82,
    85,
    71,
    84,
    71
]

export const barGraphYAxis = [
    77,
    76,
    68,
    67,
    81,
    88,
    84,
    76,
    73,
    66,
    88,
    75,
    77,
    74,
    86,
    88,
    73,
    84,
    84,
    84,
    73,
    79,
    70,
    72,
    75,
    78,
    69,
    89,
    65,
    88
]