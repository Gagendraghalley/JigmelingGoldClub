/* Mines: materials, delivery destinations and truck capacity. */
const MATS={agg:{n:'Aggregates',p:1800,s:1400,sc:'200 mm',z:13,c:[128,130,128],d:'Graded mix for concrete and road base'},gravel:{n:'Gravel',p:1200,s:2100,sc:'300 mm',z:19,c:[150,140,122],d:'Drives, drainage and landscaping'},crushed:{n:'Crushed stone',p:1600,s:950,sc:'400 mm',z:27,c:[116,122,128],d:'Angular stone for sub-base'},sand:{n:'Sand',p:850,s:3200,sc:'50 mm',z:3,c:[196,170,124],d:'Washed sand for plaster and blockwork'},boulder:{n:'Boulders',p:2000,s:600,sc:'3 m',z:74,c:[134,130,120],d:'Retaining walls and river protection'}};
const DEST=[['Gelephu town',10],['Sarpang',32],['Tsirang',95],['Trongsa',210]];
const TK=15;
