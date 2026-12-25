/* Estate map: a drawn concept map of Gelephu Mindfulness City, not to scale. Every position is a sample, in map units
   on a 1000 × 600 drawing (js/ui/map.js). A property's area (its "a" field) places it in a zone, and the properties of
   one zone fan out around the zone's centre in list order. A property in an area with no zone goes to the map centre. */
const ZONES={'Royal Jigmeling Golf Club':{x:610,y:320,l:'Royal Jigmeling Golf Club'},'Riverfront, GMC':{x:330,y:296,l:'Riverfront'},'Foothills, GMC':{x:805,y:176,l:'Foothills'},'Town centre, GMC':{x:545,y:488,l:'Town centre'}};
const FAN=[[0,0],[-66,-30],[66,-30],[-66,40],[66,40],[0,-64],[0,78]];
// Places that are not in the property lists: the golf course itself and the mine.
const COURSE={id:'course',n:'Royal Jigmeling golf course',a:'Royal Jigmeling Golf Club',d:'A proposed 18-hole course on a 192-acre site, with tee times every fifteen minutes.'};
const MINE={id:'chrumpey',n:'Chrumpey Mines',a:'Riverbed quarry, GMC',x:175,y:128,l:'Chrumpey Mines',d:'Proposed materials supply: aggregates, gravel, crushed stone, sand and boulders, hauled to site.'};
