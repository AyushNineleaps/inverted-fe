export interface OrgConfiguration {
    departmentId: number,
    departmentName: string
    levelDesignations: [
        {
            designations: [
                { id: number, title: string, isDeleted: boolean }
            ]
            levelId: number
            levelName: string
        }
    ]
}