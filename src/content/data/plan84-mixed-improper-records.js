export const PLAN84_DATA = [
  { itemId: 'plan84-01', itemRevision: '1', mixed: ['1','1','2'], options: [['1','2'],['2','2'],['3','2'],['4','2']] },
  { itemId: 'plan84-02', itemRevision: '1', mixed: ['1','1','4'], options: [['5','4'],['4','4'],['6','4'],['8','4']] },
  { itemId: 'plan84-03', itemRevision: '1', mixed: ['1','3','4'], options: [['4','4'],['7','4'],['6','4'],['8','4']] },
  { itemId: 'plan84-04', itemRevision: '1', mixed: ['1','2','8'], options: [['8','8'],['9','8'],['12','8'],['10','8']] },
];
export const PLAN84_DATA_V2 = [
  { itemId: 'plan84-05', itemRevision: '1', mixed: ['1','1','3'], options: [['3','3'],['4','3'],['5','3'],['6','3']] },
  { itemId: 'plan84-06', itemRevision: '1', mixed: ['1','2','3'], options: [['3','3'],['4','3'],['6','3'],['5','3']] },
  { itemId: 'plan84-07', itemRevision: '1', mixed: ['1','2','4'], options: [['6','4'],['4','4'],['5','4'],['8','4']] },
];
export const PLAN84_ALL_DATA = [...PLAN84_DATA, ...PLAN84_DATA_V2];
export const PLAN84_SET_V1 = { setId: 'mixed-to-improper-bridge', setRevision: '1', items: [
  {itemId:'plan84-01',itemRevision:'1'}, {itemId:'plan84-02',itemRevision:'1'},
  {itemId:'plan84-03',itemRevision:'1'}, {itemId:'plan84-04',itemRevision:'1'},
] };
export const PLAN84_SET_V2 = { setId: 'mixed-to-improper-bridge', setRevision: '2', items: [
  {itemId:'plan84-01',itemRevision:'1'}, {itemId:'plan84-02',itemRevision:'1'},
  {itemId:'plan84-03',itemRevision:'1'}, {itemId:'plan84-05',itemRevision:'1'},
  {itemId:'plan84-06',itemRevision:'1'}, {itemId:'plan84-07',itemRevision:'1'},
] };
export const PLAN84_SETS = [PLAN84_SET_V1, PLAN84_SET_V2];
export const PLAN84_ACTIVE_SET = PLAN84_SET_V1;
