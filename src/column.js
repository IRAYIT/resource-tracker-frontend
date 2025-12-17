export const OPENINGCOLUMNS = [{
  id: 'name',
  header: 'OPENING NAME',
  accessorKey: 'name'
},
{
  id: 'technology',
  header: 'TECHNOLOGY',
  accessorKey: 'technology'
},
{
  id: 'skill',
  header: 'SKILL',
  accessorKey: 'skill'
},
{
  id: 'experience',
  header: 'EXPERIENCE',
  accessorKey: 'experience'
},
{
  id: 'status',
  header: 'STATUS',
  accessorKey: 'status'
}
]

export const MANAGERESOURCECOLUMNS = [
  {
    id: 'firstName',
    header: 'FIRSTNAME',
    accessorKey: 'firstName',
  },
  {
    id: 'technology',
    header: 'TECHNOLOGY',
    accessorKey: 'technology',
  },
  {
    id: 'skill',
    header: 'SKILLS',
    accessorKey: 'skill',
  },
  {
    id: 'experience',
    header: 'EXPERIENCE',
    accessorKey: 'experience',
  },
  {
    id: 'status',
    header: 'STATUS',
    accessorKey: 'status',
  },
];

export const PROJECTCOLUMNS = [
  {
    id: 'name',
    header: 'PROJECT NAME',
    accessorKey: 'name',
  },
  {
    id: 'developer',
    header: 'DEVELOPER',
    accessorFn: (row) => row.resourceDto?.resourceName || 'N/A',
  },
  {
    id: 'technology',
    header: 'TECHNOLOGY',
    accessorKey: 'technology',
  },
  {
    id: 'skills',
    header: 'SKILLS',
    accessorKey: 'skills',
  },
  {
    id: 'status',
    header: 'STATUS',
    accessorKey: 'status',
  },
];
export const LEAVEMANAGEMENTCOLUMNS = [
  {
    id: 'employeeName',
    header: 'EMPLOYEE NAME',
    accessorKey: 'employeeName',
  },
  {
    id: 'leaveType',
    header: 'LEAVE TYPE',
    accessorFn: (row) => row.leaveTypeDTO?.type || 'N/A',
  },
  {
    id: 'absenceFrom',
    header: 'LEAVE FROM',
    accessorKey: 'absenceFrom',
    cell: ({ getValue }) => {
    const date = new Date(getValue());
    return date.toISOString().split('T')[0]; 
  }
  },
  {
    id: 'absenceTo',
    header: 'LEAVE TO',
    accessorKey: 'absenceTo',
    cell: ({ getValue }) => {
    const date = new Date(getValue());
    return date.toISOString().split('T')[0]; 
  }
  },
  {
    id: 'totalDays',
    header: 'TOTAL DAYS',
    accessorKey: 'totalDays',
  },
  {
    id: 'leaveStatus',
    header: 'LEAVE STATUS',
    accessorKey: 'leaveStatus',
  },
];
