import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigurationService {

  constructor() { }

  returnLevelData() {

    let groupData = {
      DepartmentId: 123,
      DepartmentName: "Information Technology",
      LevelDesignations: [
        {
          LevelId: 1,
          LevelName: "Level 1",
          Designations: [
            { Id: 1, Title: "SD1", IsDeleted: false },
            { Id: 2, Title: "SD2", IsDeleted: false },
            { Id: 3, Title: "SD3", IsDeleted: false },
            { Id: 4, Title: "SD4", IsDeleted: false },
          ]
        },
        {
          LevelId: 2,
          LevelName: "Level 2",
          Designations: [
            { Id: 1, Title: "HR1", IsDeleted: false },
            { Id: 2, Title: "HR2", IsDeleted: false },
            { Id: 3, Title: "HR3", IsDeleted: false },
            { Id: 4, Title: "HR4", IsDeleted: false },
          ]
        },
        {
          LevelId: 3,
          LevelName: "Level 3",
          Designations: [
            { Id: 1, Title: "PE1", IsDeleted: false },
            { Id: 2, Title: "PE2", IsDeleted: false },
            { Id: 3, Title: "PE3", IsDeleted: false },
            { Id: 4, Title: "PE4", IsDeleted: false },
          ]
        }
      ]
    }

    return groupData;
  }
}
