function validateVehicleData(vehiclesTable){
    verifyDuplicates(vehiclesTable)
    detectInconsistencies(vehiclesTable)
    verifyRowsAreFilled(vehiclesTable)

}

function verifyDuplicates(vehiclesTable){

}

const vehiclesTableExample = [['VehicleId', 'Make', 'Model', 'PartId', 'RecordId'], 
                                ['V001', 'Toyota', 'Corolla', ' P001', 'D001'],
                                ['V002', 'Honda', 'Civic', ' P002', 'D002'], 
                                ['V003', '',        'Focus', ' P003', 'D003'],
                                ['V004', 'Ford',            '', ' P004', 'D004'],
                                ['V001', 'Toyota',      'Corolla', ' P005', 'D005'],
                                ['V005', 'Mazda',    '3', ' P006', ''],
                                ['V999', 'Tesla', 'Model S', ' P007', 'D007'],
                                ['V006', 'Hyundai', 'Eleantra', ' P002', 'D008'],]