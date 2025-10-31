import { test, expect } from '@playwright/test';

test.describe('Validate vehicle data', () => {

  const vehiclesTableExample = [['VehicleId', 'Make', 'Model', 'PartId', 'RecordId'],
  ['V001', 'Toyota', 'Corolla', 'P001', 'D001'],
  ['V002', 'Honda', 'Civic', 'P002', 'D002'],
  ['V003', 'Ford', 'Focus', 'P003', 'D003']]


  test('Verify table has no duplicates', async ({ }) => {

    const duplicates = areThereDuplicates(vehiclesTableExample)

    await expect(duplicates).toBe(false);
  });

  test('Verify table has all its rows filled', async ({ }) => {

    const filled = areAllRowsFilled(vehiclesTableExample)
    await expect(filled).toBe(true);
  });




})

function areThereDuplicates(vehiclesTable) {
  let isDuplicate = false
  let arrayOfFirstElements = []
  for (let i = 0; i < vehiclesTable.length; i++) {
    for (let j = 0; j < 1; j++) {
      arrayOfFirstElements.push(vehiclesTable[i][j])
    }
  }
  const mySet = new Set(arrayOfFirstElements);
  if (arrayOfFirstElements.length != mySet.size) {
    isDuplicate = true
  }

  return isDuplicate
}

function areAllRowsFilled(vehiclesTable) {
  let isFilled = true
  for (let i = 0; i < vehiclesTable.length; i++) {
    for (let j = 0; j < i; j++) {
      if (vehiclesTable[i][j] == null) {
        isFilled = false
      }
    }
  }
  return isFilled
}
